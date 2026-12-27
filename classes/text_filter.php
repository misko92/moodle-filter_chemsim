<?php
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

namespace filter_chemsim;

use filter_chemsim\local\anims;
use filter_chemsim\local\sims;

/**
 * Turns [chemsim name option=value ...] shortcodes into embedded simulations and
 * [chemanim name] shortcodes into embedded animations ([chemanim] alone is the gallery).
 *
 * Example: [chemsim pes mode=build el=Fe] or [chemsim equilibrium predict=1].
 * The simulations are self-contained HTML files in this plugin's sims/ folder;
 * the animations share one player in the anims/ folder.
 * Shortcodes inside tags, <pre> or <code> are left alone, as are unknown
 * simulation names (so a typo stays visible to the teacher).
 *
 * @package    filter_chemsim
 * @copyright  2026 Moodle
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class text_filter extends \core_filters\text_filter {
    /** @var string Shortcode pattern: name, then optional key=value pairs. The name may be left out (gallery). */
    private const PATTERN = '/\[(chemsim|chemanim)(?:(?:\s|&nbsp;|\x{00A0})+([a-z][a-z0-9_]*))?' .
        '((?:(?:\s|&nbsp;|\x{00A0})+[a-z][a-z0-9_]*=[^\s\x{00A0}\]&<"\']+)*)(?:\s|&nbsp;|\x{00A0})*\]/iu';

    #[\Override]
    public function filter($text, array $options = []) {
        if (!is_string($text) || !self::has_shortcode($text)) {
            return $text;
        }
        $parts = preg_split('/(<[^>]*>)/', $text, -1, PREG_SPLIT_DELIM_CAPTURE);
        $skip = 0;
        foreach ($parts as $i => $part) {
            if ($part === '') {
                continue;
            }
            if ($part[0] === '<') {
                if (preg_match('~^<(/?)(pre|code)\b~i', $part, $m)) {
                    $skip = max(0, $skip + ($m[1] === '/' ? -1 : 1));
                }
                continue;
            }
            if (!$skip && self::has_shortcode($part)) {
                $parts[$i] = preg_replace_callback(self::PATTERN, [$this, 'render'], $part);
            }
        }
        return implode('', $parts);
    }

    /**
     * Quick check for either shortcode.
     *
     * @param string $text
     * @return bool
     */
    private static function has_shortcode(string $text): bool {
        return stripos($text, '[chemsim') !== false || stripos($text, '[chemanim') !== false;
    }

    /**
     * Render one shortcode match.
     *
     * @param array $m regex match
     * @return string HTML
     */
    private function render(array $m): string {
        $isanim = strtolower($m[1]) === 'chemanim';
        $name = strtolower($m[2]);
        $sim = $isanim ? anims::get($name) : sims::get($name);
        if (!$sim) {
            return $m[0];
        }
        $params = $sim['params'] ?? [];
        $height = $sim['height'];
        preg_match_all('/([a-z][a-z0-9_]*)=([^\s\x{00A0}\]&<"\']+)/iu', $m[3], $pairs, PREG_SET_ORDER);
        foreach ($pairs as [, $key, $value]) {
            $key = strtolower($key);
            if ($key === 'height' && ctype_digit($value)) {
                $height = max(200, min(4000, (int) $value));
            } else if (in_array($key, $sim['options'], true)) {
                $params[$key] = $value;
            }
        }
        // An animation as a figure (figure=1) is only the picture, so it starts shorter.
        $figure = $isanim && ($params['figure'] ?? '') === '1';
        if ($figure && !preg_match('/\bheight=\d/', $m[3])) {
            $height = 420;
        }
        $params['v'] = get_config('filter_chemsim', 'version');
        if ($isanim || $name === '') {
            // Purging the caches also makes browsers fetch changed files.
            $params['v'] .= '.' . theme_get_revision();
        }
        $url = new \moodle_url('/filter/chemsim/' . ($isanim ? 'anims/' : 'sims/') . $sim['file'], $params);
        $title = get_string($sim['string'] ?? 'sim_' . $name, 'filter_chemsim');

        $html = \html_writer::tag('iframe', '', [
            'class' => 'filter-chemsim-frame',
            'src' => $url->out(false),
            'title' => $title,
            'loading' => 'lazy',
            'allow' => 'fullscreen',
            'style' => "width:100%;height:{$height}px;border:0;display:block",
        ]);
        // Full screen opens in the same tab; the simulation shows a "Back to FHSChem" bar
        // that returns to the page the shortcode was on.
        $fullurl = new \moodle_url($url);
        $fullurl->remove_params('figure');    // Full screen shows the whole player, with its steps.
        $back = $this->back_url();
        if ($back) {
            $fullurl->param('back', $back);
        }
        $link = \html_writer::link(
            $fullurl,
            get_string('openfull', 'filter_chemsim'),
            ['class' => 'filter-chemsim-open small']
        );
        return \html_writer::div($html . $link, 'filter-chemsim') . $this->resize_script();
    }

    /**
     * The URL of the page being shown, for the "Back to FHSChem" bar in full-screen view.
     *
     * @return string|null
     */
    private function back_url(): ?string {
        global $PAGE;
        if (!empty($PAGE) && $PAGE->has_set_url()) {
            return $PAGE->url->out(false);
        }
        return null;
    }

    /**
     * A small script that sizes each frame to the height its
     * simulation reports with postMessage, and points the full-screen link at
     * what the frame shows (works wherever filtered text is shown,
     * including quiz questions and content loaded later). It is added after every
     * shortcode, because filtered text is cached piece by piece; the window flag makes
     * sure only one listener is installed.
     *
     * @return string
     */
    private function resize_script(): string {
        return '<script>(function(){if(window.filterChemsimResize)return;window.filterChemsimResize=1;' .
            'window.addEventListener("message",function(e){var d=e.data;if(!d||d.chemsim!=="height")return;' .
            'document.querySelectorAll("iframe.filter-chemsim-frame").forEach(function(f){' .
            'if(f.contentWindow===e.source){var h=Math.max(100,Math.min(4000,Math.ceil(+d.h||0)+4));' .
            'f.style.height=h+"px";' .
            // Keep the full-screen link on what the frame shows now: in a gallery that is the chosen item.
            'try{var a=f.parentNode.querySelector("a.filter-chemsim-open"),' .
            'u=new URL(f.contentWindow.location.href),' .
            'b=new URL(a.href).searchParams.get("back"),s=u.searchParams.get("sim");' .
            'if(s&&/^[a-z]+$/.test(s)){u.searchParams.delete("sim");' .
            'u.pathname=u.pathname.replace(/gallery\\.html$/,s+".html");}' .
            'if(b)u.searchParams.set("back",b);a.href=u.href;}catch(x){}' .
            '}});});})();</script>';
    }
}
