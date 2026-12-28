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

/**
 * Tests for the chemsim shortcode filter.
 *
 * @package    filter_chemsim
 * @category   test
 * @copyright  2026 Moodle
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 * @covers     \filter_chemsim\text_filter
 */
final class text_filter_test extends \advanced_testcase {
    /**
     * Run the filter on some text.
     *
     * @param string $text
     * @return string
     */
    private function run_filter(string $text): string {
        $filter = new text_filter(\context_system::instance(), []);
        return $filter->filter($text);
    }

    public function test_basic_shortcode(): void {
        $out = $this->run_filter('<p>Try this: [chemsim pes mode=build el=Fe]</p>');
        $this->assertStringContainsString('<iframe', $out);
        $this->assertStringContainsString('/filter/chemsim/sims/pes.html?mode=build&amp;el=Fe', $out);
        $this->assertStringContainsString('height:1150px', $out);
        $this->assertStringContainsString('Photoelectron spectroscopy builder', $out);
        $this->assertStringNotContainsString('[chemsim', $out);
    }

    public function test_unknown_options_dropped_and_height(): void {
        $out = $this->run_filter('[chemsim equilibrium predict=1 src=http://evil.example height=700]');
        $this->assertStringContainsString('equilibrium.html?predict=1', $out);
        $this->assertStringNotContainsString('evil', $out);
        $this->assertStringContainsString('height:700px', $out);
    }

    public function test_plus_sign_is_encoded(): void {
        $out = $this->run_filter('[chemsim pes el=Fe2+]');
        $this->assertStringContainsString('el=Fe2%2B', $out);
    }

    public function test_unknown_sim_left_alone(): void {
        $text = '<p>[chemsim nosuchsim mode=x]</p>';
        $this->assertSame($text, $this->run_filter($text));
    }

    public function test_code_and_attributes_left_alone(): void {
        $text = '<p><code>[chemsim pes]</code> <a title="[chemsim pes]">x</a></p><pre>[chemsim equilibrium]</pre>';
        $this->assertSame($text, $this->run_filter($text));
    }

    public function test_nbsp_from_editor(): void {
        $out = $this->run_filter('<p>[chemsim&nbsp;pes&nbsp;mode=identify]</p>');
        $this->assertStringContainsString('pes.html?mode=identify', $out);
    }

    public function test_unicode_nbsp(): void {
        $out = $this->run_filter("<p>[chemsim\u{00A0}pes\u{00A0}mode=build]</p>");
        $this->assertStringContainsString('pes.html?mode=build', $out);
    }

    public function test_quotes_cannot_break_out(): void {
        $out = $this->run_filter('[chemsim pes el=Na"onload=alert(1)]');
        $this->assertStringNotContainsString('<iframe', $out);
    }

    public function test_full_screen_link_returns_to_page(): void {
        global $PAGE;
        $PAGE->set_url(new \moodle_url('/mod/page/view.php', ['id' => 42]));
        $out = $this->run_filter('[chemsim pes]');
        $this->assertMatchesRegularExpression(
            '~<a [^>]*href="[^"]*pes\.html\?v=[^"]*back=[^"]*mod%2Fpage%2Fview\.php[^"]*"~',
            $out
        );
        $this->assertStringNotContainsString('target="_blank"', $out);
        // The frame itself never carries the back link.
        $this->assertMatchesRegularExpression('~<iframe[^>]*src="[^"]*pes\.html\?v=\d+"~', $out);
    }

    public function test_solubility_options(): void {
        $out = $this->run_filter('[chemsim solubility mode=mix salt=PbI2 colour=red]');
        $this->assertStringContainsString('solubility.html?mode=mix&amp;salt=PbI2', $out);
        $this->assertStringNotContainsString('colour', $out);
        $this->assertStringContainsString('Solubility box', $out);
    }

    public function test_gaslaws_and_kinetics_options(): void {
        $out = $this->run_filter('[chemsim gaslaws mode=mix graph=VT] [chemsim kinetics mode=identify order=2 k=5]');
        $this->assertStringContainsString('gaslaws.html?mode=mix&amp;graph=VT', $out);
        $this->assertStringContainsString('kinetics.html?mode=identify&amp;order=2&amp;v=', $out);
        $this->assertStringNotContainsString('k=5', $out);
        $hits = $this->run_filter('[chemsim gaslaws mode=hits gas=Xe]');
        $this->assertStringContainsString('gaslaws.html?mode=hits&amp;gas=Xe', $hits);
    }

    public function test_every_sim_has_a_file_and_a_title(): void {
        foreach (\filter_chemsim\local\sims::names() as $name) {
            $sim = \filter_chemsim\local\sims::get($name);
            $this->assertFileExists(__DIR__ . '/../sims/' . $sim['file']);
            $this->assertNotEmpty(get_string('sim_' . $name, 'filter_chemsim'));
            $out = $this->run_filter('[chemsim ' . $name . ']');
            $this->assertStringContainsString($sim['file'] . '?v=', $out);
        }
    }

    public function test_galvanic_options(): void {
        $out = $this->run_filter('[chemsim galvanic left=Cu right=Ag predict=1]');
        $this->assertStringContainsString('galvanic.html?left=Cu&amp;right=Ag&amp;predict=1', $out);
    }

    public function test_animation(): void {
        $out = $this->run_filter('<p>[chemanim dissolving title=0 src=x]</p>');
        $this->assertStringContainsString('/filter/chemsim/anims/player.html?anim=dissolving&amp;lang=en&amp;title=0&amp;v=', $out);
        $this->assertStringContainsString('title="Dissolving an ionic compound"', $out);
        $this->assertStringNotContainsString('src=x', $out);
        $this->assertStringContainsString('lang=es&amp;', $this->run_filter('[chemanim dissolving lang=es]'));
    }

    public function test_animation_figure(): void {
        $out = $this->run_filter('[chemanim states figure=1]');
        $this->assertStringContainsString('anims/player.html?anim=states&amp;lang=en&amp;figure=1&amp;v=', $out);
        $this->assertStringContainsString('height:420px', $out);
        // The full-screen link shows the whole player.
        $this->assertMatchesRegularExpression('~filter-chemsim-open[^>]*>|href="[^"]*anim=states&amp;lang=en&amp;v=~', $out);
        $this->assertSame(1, substr_count($out, 'figure=1'));
        $this->assertStringContainsString('height:500px', $this->run_filter('[chemanim states figure=1 height=500]'));
    }

    public function test_animation_gallery(): void {
        $out = $this->run_filter('[chemanim] and [chemanim height=500]');
        $this->assertSame(2, preg_match_all('~<iframe[^>]*anims/player\.html\?lang=en&amp;v=~', $out));
        $this->assertStringContainsString('height:500px', $out);
        $this->assertStringContainsString('title="Chemistry animations"', $out);
    }

    public function test_animation_and_simulation_names_are_separate(): void {
        $text = '[chemanim pes] [chemsim dissolving]';
        $this->assertSame($text, $this->run_filter($text));
    }

    public function test_every_animation_is_complete(): void {
        $index = file_get_contents(__DIR__ . '/../anims/index.js');
        preg_match_all('/name: "([a-z0-9_]+)"(?:, file: "([a-z0-9_]+)")?/', $index, $m);
        $this->assertEqualsCanonicalizing(\filter_chemsim\local\anims::names(), $m[1]);
        $files = array_combine($m[1], $m[2]);
        foreach (\filter_chemsim\local\anims::names() as $name) {
            // Several animations can share one file (file: "..." in index.js).
            $this->assertFileExists(__DIR__ . '/../anims/' . ($files[$name] ?: $name) . '.js');
            $this->assertFileExists(__DIR__ . '/../anims/' . $name . '.jpg');
            $this->assertTrue(get_string_manager()->string_exists('anim_' . $name, 'filter_chemsim'));
        }
    }

    public function test_simulation_gallery(): void {
        $out = $this->run_filter('[chemsim]');
        $this->assertStringContainsString('/filter/chemsim/sims/gallery.html', $out);
        // The gallery page lists exactly the registered simulations, and each one has a picture.
        $dir = __DIR__ . '/../sims/';
        preg_match_all('/^\s*\{"name": "(\w+)"/m', file_get_contents($dir . 'gallery.html'), $m);
        $this->assertEqualsCanonicalizing(\filter_chemsim\local\sims::names(), $m[1]);
        foreach ($m[1] as $name) {
            $this->assertFileExists($dir . $name . '.jpg');
        }
    }

    public function test_text_without_shortcode_unchanged(): void {
        $text = '<p>No simulations here [chem] at all.</p>';
        $this->assertSame($text, $this->run_filter($text));
    }
}
