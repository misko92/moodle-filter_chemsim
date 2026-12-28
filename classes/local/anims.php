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

namespace filter_chemsim\local;

/**
 * Registry of the animations shipped in the anims/ folder.
 *
 * All of them are shown by the same player (anims/player.html). Without a name
 * the player shows a gallery of every animation.
 *
 * @package    filter_chemsim
 * @copyright  2026 Moodle
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class anims {
    /** @var string[] animation names; each has a <name>.js and <name>.jpg file and an entry in anims/index.js */
    private const ANIMS = [
        'acids', 'atomsize', 'balancing', 'boiling', 'bondenergy', 'bonding',
        'boyle', 'buffer', 'carbonforms', 'catalyst', 'charles', 'collisions', 'commonion',
        'cusilver', 'diffusion', 'dispersion', 'dissolving', 'electrolytes', 'electronjump',
        'electroplating', 'endpoint', 'exoendo', 'galvanic', 'gaylussac', 'heatflow',
        'hybrid', 'icefloats', 'leadiodide', 'leadiodideshort', 'limiting', 'lonepairs',
        'mechanism', 'metals', 'no2temp', 'overwater', 'precipitation', 'reachequil',
        'sigmapi', 'states', 'sugarsalt', 'temprate', 'thermaleq', 'titrating',
        'vsepr34', 'vsepr56', 'vseprdomains', 'zinccopper',
    ];

    /**
     * Look up an animation, or the gallery.
     *
     * @param string $name shortcode name, e.g. "dissolving", or '' for the gallery
     * @return array|null [file, height, options, params, string] or null if unknown
     */
    public static function get(string $name): ?array {
        $name = strtolower($name);
        if ($name !== '' && !in_array($name, self::ANIMS, true)) {
            return null;
        }
        return [
            'file' => 'player.html',
            'height' => $name === '' ? 600 : 850,
            'options' => ['lang', 'title', 'figure'],
            'params' => ($name === '' ? [] : ['anim' => $name]) + ['lang' => current_language()],
            'string' => $name === '' ? 'animgallery' : 'anim_' . $name,
        ];
    }

    /**
     * All animation names.
     *
     * @return string[]
     */
    public static function names(): array {
        return self::ANIMS;
    }
}
