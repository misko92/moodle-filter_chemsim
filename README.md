# Chemistry simulations filter (filter_chemsim)

Embeds interactive chemistry simulations anywhere Moodle shows formatted text
(pages, labels, quiz questions, lessons, forum posts) with a shortcode:

    [chemsim pes]
    [chemsim pes mode=build el=Fe]
    [chemsim pes mode=identify tabs=0]
    [chemsim equilibrium predict=1]
    [chemsim boltzmann]
    [chemsim boltzmann mode=energy]
    [chemsim gaslaws]
    [chemsim gaslaws mode=mix]
    [chemsim gaslaws mode=hits gas=Xe]
    [chemsim kinetics]
    [chemsim kinetics mode=identify]
    [chemsim lewis species=SO4]
    [chemsim lewis mode=shape]
    [chemsim spectra mode=elements]
    [chemsim titration analyte=NH3]
    [chemsim galvanic left=Cu right=Ag predict=1]
    [chemsim vaporpressure mode=heating]
    [chemsim massspec mode=identify]
    [chemsim beerslaw mode=calibrate]
    [chemsim gibbs reaction=caco3]
    [chemsim solubility salt=PbI2]
    [chemsim solubility mode=mix]
    [chemsim photoelectric mode=predict]
    [chemsim imf a=H2O b=H2S]
    [chemsim imf mode=trends series=hyd]
    [chemsim electrolysis mode=products state=aq]
    [chemsim cathoderay mode=measure]
    [chemsim goldfoil mode=atom model=plum]
    [chemsim orbitals mode=shapes orb=3dz2]
    [chemsim orbitals mode=fill el=Fe]
    [chemsim trends prop=ie]
    [chemsim trends mode=why a=Na b=Cl]

and short animations with their own player:

    [chemanim bonding]
    [chemanim dissolving]
    [chemanim precipitation]
    [chemanim]

Every simulation shows a short guided tour the first time a student opens it (each tab separately)
(remembered in that browser; the ? button replays it).

The simulations are self-contained HTML files in `sims/` (no external scripts,
no tracking, nothing stored on the server). Each one is shown in a frame that
resizes itself to fit; an "Open full screen" link opens it on its own.
In full-screen view the simulation zooms to fill a large window (as far as the
height allows, so nothing needs scrolling; add `fit=0` to the URL to turn this off)
and shows a "Back to FHSChem" bar. Every simulation has a "↺ Reset" button next to
the ? button that starts it over as it was opened (handy in the Moodle app, which
has no reload button).

## Simulations

`[chemsim name]` shows a simulation; `[chemsim]` on its own shows a gallery of all of them.

| Name | What it is | Options |
|---|---|---|
| `beerslaw` | Spectrophotometer: absorbance spectrum (KMnO₄, Blue 1 dye, CuSO₄), concentration, path length and wavelength (A = εbc, %T); calibration-curve tab with standards, best-fit line and an unknown to determine | `mode` = explore / calibrate; `solution` = KMnO4, blue1 or CuSO4; `title=0`; `tour=0` |
| `boltzmann` | Maxwell–Boltzmann: speed distribution of a colliding gas (temperature, He/N₂/CO₂/Xe, He + Xe mixture, same-speed start) and the kinetic-energy distribution with a draggable E<sub>a</sub>, catalyst and temperature comparison | `mode` = speed / energy; `gas` = He, N2, CO2, Xe or mix; `title=0`; `tour=0` |
| `cathoderay` | Thomson's cathode ray tube drawn to scale: electron gun voltage, charged deflection plates and a magnetic field, beam and glowing spot on a cm screen; cathode metal and gas make no difference; H+ ions at the same speed for comparison; predict tab (9 situations); measure e/m tab (balance the fields for v = E/B, then the electric field alone gives e/m) | `mode` = explore / predict / measure; `title=0`; `tour=0` |
| `electrolysis` | Electrolytic cell: plating Cu, Ag, Ni, Zn or Cr with an inert or same-metal anode, current and time, charge → mol e⁻ → mass chain, mass vs charge graph per metal (Faraday's law); molten vs aqueous products tab (predict, then electrolyze; E° table including water, minimum voltage); Faraday problems tab with worked solutions | `mode` = plating / products / problems; `solution` = CuSO4, AgNO3, NiSO4, ZnSO4 or Cr2SO43; `state` = aq; `title=0`; `tour=0` |
| `equilibrium` | 2 NO₂ ⇌ N₂O₄ particle box: Le Chatelier changes, Q vs K, forward/reverse rates | `predict=1` turns on "predict first"; `title=0` hides the heading; `tour=0` stops the first-visit tour starting by itself |
| `galvanic` | Galvanic cell with 8 metals: anode/cathode, electron flow in the wire, salt-bridge ions, half-reactions, E°cell, ΔG°, K; Nernst equation with adjustable concentrations; concentration cells; the cell runs down to E = 0 when a bulb is connected; removing the salt bridge | `left`, `right` = Mg, Al, Zn, Fe, Ni, Pb, Cu or Ag; `predict=1` asks which electrode is the anode first; `title=0`; `tour=0` |
| `gaslaws` | Ideal gas in a container with a piston (locked or free) and a pressure gauge; wall hits shown; record points and graph P vs V, P vs 1/V, P vs T, V vs T (with °C extrapolation to absolute zero), P vs n, V vs n; partial-pressures tab with He + Xe (Dalton's law); pressure = collisions tab (hits on the piston as a strip chart of spikes, how often × how hard = pressure against a reference, He/Ne/N₂/Ar/CO₂/Xe, slow motion, follow one molecule) | `mode` = laws / mix / hits; `graph` = PV, PinvV, PT, VT, Pn or Vn; `gas` = He, Ne, N2, Ar, CO2 or Xe (hits tab); `title=0`; `tour=0` |
| `gibbs` | ΔG° = ΔH° − TΔS°: bars for the enthalpy and entropy terms, ΔG° vs T graph with crossover temperature, the four sign cases, K; real reactions or custom values; practice tab | `mode` = explore / practice; `reaction` = caco3, nh3, h2o2, o3, melt or custom; `title=0`; `tour=0` |
| `geometry` | Molecular geometry in 3D (drag to turn): add bonded atoms and lone pairs and watch the shape change, from linear to octahedral, with bond angles; 15 real molecules; practice tab | `mode` = build / molecules / practice; `atoms` = 1–6 and `pairs` = 0–3 (starting shape); `molecule` = CO2, HCN, BF3, CH2O, SO2, CH4, NH3, H2O, PCl5, SF4, ClF3, XeF2, SF6, BrF5, XeF4; `title`, `tour` |
| `polarity` | Bond dipoles and the dipole of the whole molecule in 3D (drag to turn): 16 molecules, or change the outer atoms on seven shapes; add the arrows tip to tail to see if they cancel; practice tab | `mode` = molecules / build / practice; `molecule` = Cl2, HCl, CO2, HCN, BF3, CH2O, SO2, CH4, CCl4, CHCl3, CH2Cl2, NH3, H2O, SF4, XeF4, SF6; `shape` = linear, bent, trigonal-planar, trigonal-pyramidal, tetrahedral, trigonal-bipyramidal, octahedral; `title`, `tour` |
| `hybrid` | Hybrid orbitals in 3D (drag to turn): mix one s with one, two or three p orbitals; hybrids, lone pairs, sigma and pi bonds in nine molecules, with a double bond you can twist; practice tab | `mode` = mix / molecules / practice; `type` = sp, sp2, sp3; `molecule` = CH4, NH3, H2O, C2H6, C2H4, CH2O, C2H2, HCN, CO2; `title`, `tour` |
| `goldfoil` | Rutherford scattering: alpha source, foil (Au, Pt, Ag, Cu, Al), zinc sulfide screen ring with flashes, counts by angle on a log histogram against Rutherford's formula (about 1 in 8000 bounce back), nuclear vs plum pudding model; inside-the-atom tab (whole atom and a 1000× zoom on the nucleus with real hyperbolic paths, closest approach); predict tab (changes and conclusions) | `mode` = experiment / atom / predict; `metal` = Au, Pt, Ag, Cu or Al; `model` = plum; `title=0`; `tour=0` |
| `imf` | Intermolecular forces: two substances side by side as to-scale molecules (50 substances), temperature slider and slow heating show melting and boiling at the real temperatures, hydrogen-bond / dipole–dipole / dispersion attractions drawn, predict-then-explain comparison; boiling-point trend graphs (hydride groups 14–17, noble gases and halogens, alkanes and alcohols, similar-mass molecules, C₅H₁₂ isomers); rank-three tab | `mode` = compare / trends / rank; `a`, `b` = substance keys, e.g. CH3OCH3, C2H5OH, H2O; `series` = hyd, ng, alk, same or iso; `title=0`; `tour=0` |
| `kinetics` | A → products at zero, first or second order: particle view plus [A], ln[A] and 1/[A] vs time with best-fit lines, half-lives and a data table; identify tab with a mystery reaction (find the order and k with units) | `mode` = explore / identify; `order` = 0, 1 or 2; `title=0`; `tour=0` |
| `bondcurve` | Potential energy vs distance between two nuclei: drag two atoms and the curve draws itself, with attraction and repulsion arrows; mark the bond length and bond energy; compare up to four bonds; practice tab | `mode` = explore / compare / practice; `bond` = H2, HF, HCl, HBr, HI, F2, Cl2, Br2, I2, O2, N2; `set` = order, hx, hal, diat (compare tab); `title`, `tour` |
| `lewis` | Lewis structure builder for 58 molecules and ions (tap bonds and atoms): electron counter, octet and formal-charge feedback, expanded octets with formal charge minimized, resonance structures; 3D VSEPR tab with electron-domain and molecular geometry, bond angles, hybridization, bond dipoles and polarity | `mode` = build / shape; `species` = e.g. SO4, XeF4, NO3m; `title=0`; `tour=0` |
| `massspec` | Mass spectrometer animation building the spectrum of an element (B, Ne, Mg, Si, Cl, Cu, Ga, Br, Rb, Zr, Ag) or Cl₂ molecules; average atomic mass calculation; identify-the-element tab | `mode` = explore / identify; `el` = element symbol or Cl2; `title=0`; `tour=0` |
| `orbitals` | The quantum mechanical atom: shells → subshells → orbitals map with the four quantum numbers and an "allowed or not?" quiz; orbital shapes 1s–4f from exact hydrogen wave functions as rotatable 3D electron clouds (phase colours, whole subshell together, same-scale option) or cross-sections showing nodes, with node counts and the radial probability graph; orbital-diagram tab for H–Kr (tap boxes, Aufbau / Pauli / Hund checks, Cr and Cu exceptions, step-by-step filling, configuration and noble-gas shorthand) | `mode` = numbers / shapes / fill; `orb` = e.g. 2p, 3dz2, 4fxyz; `el` = H to Kr; `title=0`; `tour=0` |
| `trends` | Periodic trends for the main groups up to Rn (transition metals faded): periodic table heat map for atomic radius, first ionization energy, electronegativity, electron affinity or metallic character, with trend arrows and the property-vs-Z sawtooth graph; "two tools" tab comparing any two atoms drawn to scale (Zeff and shell distance, with the group 2/13 and 15/16 ionization exceptions); atom vs ion sizes, isoelectronic series and successive ionization energies with a mystery-element quiz; "Rank them" practice with explanations | `mode` = map / why / ions / rank; `prop` = rad / ie / en / ea / met; `a`, `b` = elements to compare; `title=0`; `tour=0` |
| `pes` | Photoelectron spectroscopy: explore, how PES works, build a spectrum, identify the element (H–Ca, plus Sc, Fe, Zn, Fe²⁺) | `mode` = explore / measure / build / identify; `el` = element symbol (`Fe2+` for the ion); `compare` = element, `prev`, `next` or `none`; `tabs=0` hides the tabs; `tour=0` stops the first-visit tour from starting by itself (the ? button still shows it) |
| `photoelectric` | Photoelectric effect: lamp (150–750 nm, brightness = photons per second) on a metal plate (Cs, Na, Ca, Mg, Zn, Cu, Pt) in a vacuum tube, ejected electrons and photocurrent, E = hν, work function, KE<sub>max</sub>; graphs of KE<sub>max</sub> vs frequency (slope h, threshold ν₀), current and KE<sub>max</sub> vs brightness; predict tab (9 situations); identify-the-metal tab | `mode` = explore / predict / identify; `metal` = Cs, Na, Ca, Mg, Zn, Cu or Pt; `lambda` = wavelength in nm; `title=0`; `tour=0` |
| `solubility` | Saturated solutions and K<sub>sp</sub> (AgCl, PbI₂, Mg(OH)₂): adding solid or water, evaporating, common ion, acid; plus a "will it precipitate?" mixing tab | `mode` = sat / mix; `salt` = AgCl, PbI2 or MgOH2; `predict=1`; `title=0`; `tour=0` |
| `spectra` | Hydrogen energy levels to scale: move the electron or run a discharge tube; emission and absorption spectra (Lyman, Balmer, Paschen) with ΔE, ν and λ; identify-the-gas tab with H, He, Ne, Na, Hg and Li reference spectra and mystery tubes | `mode` = hydrogen / elements; `el` = H, He, Ne, Na, Hg or Li; `title=0`; `tour=0` |
| `titration` | Titration of HCl, CH₃COOH, HCN or NH₃ with particle view, indicator colors, pH curve with half-equivalence and equivalence points (exact pH); buffers tab comparing water and a buffer as strong acid/base is added (capacity, Henderson–Hasselbalch) | `mode` = titration / buffer; `analyte` = HCl, CH3COOH, HCN or NH3; `title=0`; `tour=0` |
| `vaporpressure` | Closed container with evaporation and condensation reaching vapor pressure (ether, ethanol, water; temperature, volume); vapor-pressure curves and normal boiling points; heating-curve tab for 1 mol of water with q calculations and kinetic vs potential energy | `mode` = vapor / heating; `liquid` = ether, ethanol or water; `title=0`; `tour=0` |

Every shortcode also accepts `height=` (pixels) for the starting frame height.
Options a simulation doesn't know are dropped, and unknown simulation names are
left as text so typos are easy to spot. Shortcodes inside `<code>` or `<pre>`
are not converted.

## Animations

`[chemanim name]` shows an animation; `[chemanim]` on its own shows a gallery of all of them.
Options: `title=0` hides the heading, `lang=en` or `lang=es` fixes the language (otherwise it
follows the viewer's Moodle language), `height=` as for simulations.

The player has play/pause, a scrub bar, numbered steps, slow motion, "pause after each step" and
captions in English and Spanish. Nothing moves until play is pressed. Space plays or pauses and the
left/right arrow keys change step.

| Name | What it is |
|---|---|
| `acids` | Strong and weak acids: Every HCl ionizes. Only about 1 in 12 HF does. |
| `atomsize` | Why atoms shrink across a period: From Na to Cl: same shell, more protons, stronger pull. |
| `balancing` | Balancing equations: Add whole molecules until every atom matches. |
| `boiling` | Boiling water: which bonds break?: Hydrogen bonds break. O–H bonds do not. |
| `bondenergy` | Breaking and forming bonds: Breaking takes energy in, forming gives energy off. |
| `bonding` | Ionic and covalent bonds: Na gives an electron to Cl; two Cl atoms share a pair. |
| `boyle` | Boyle's law: Half the volume, twice the hits on the walls, twice the pressure. |
| `buffer` | How a buffer works: Add acid or base to water and to a buffer. |
| `catalyst` | Catalyst surface: C₂H₄ and H₂ react on nickel, and the nickel is not used up. |
| `charles` | Charles's law: Heat the gas: faster particles push the piston up until V doubles. |
| `collisions` | Collision theory: Enough energy and the right orientation, matched to the energy diagram. |
| `commonion` | Common ion effect: Adding NaCl makes AgCl even less soluble. |
| `cusilver` | Copper in silver nitrate: Copper replaces silver: each Ag⁺ takes one electron, silver crystals grow, and the solution turns blue as Cu²⁺ forms. |
| `diffusion` | Diffusion: light gas vs heavy gas: NH₃ and HCl race through a tube and form a white ring. |
| `dispersion` | How London dispersion forces start: A temporary dipole induces one in its neighbor. |
| `dissolving` | Dissolving an ionic compound: Water pulls a NaCl crystal apart, one ion at a time. |
| `electrolytes` | Electrolytes and the light bulb: NaCl, sugar and acetic acid in the same circuit. |
| `electronjump` | Electrons jump and give off light: Absorb a photon, jump up, fall back, give off color. |
| `electroplating` | Electroplating a key: A battery moves copper from a bar onto a key. |
| `endpoint` | End point of a titration: NaOH drops use up the H⁺ in HCl; one extra drop turns phenolphthalein faint pink. |
| `exoendo` | Exothermic and endothermic: Heat flows out of a hand warmer and into a cold pack. |
| `galvanic` | Galvanic cell: Electrons go through the wire, ions through the salt bridge. |
| `gaylussac` | Gay-Lussac's law: Heat a rigid container: faster, harder hits double the pressure. |
| `heatflow` | Heat flow: hot metal in cold water: Heat moves from iron to water until both are at 27.8 °C. |
| `carbonforms` | Diamond and graphite: Turn the two models (drag or arrow keys): a 3D network of carbon, and flat sheets. |
| `hybrid` | Hybrid orbitals: sp³, sp² and sp: Mix one s with three, two or one p orbitals. |
| `icefloats` | Why ice floats: Hydrogen bonds hold ice in open rings. |
| `leadiodide` | Precipitation: KI + Pb(NO₃)₂: Two solutions mix, yellow PbI₂(s) forms with two I⁻ for every Pb²⁺, and the spectator ions keep floating. |
| `leadiodideshort` | Precipitation: KI + Pb(NO₃)₂ (short): Two solutions mix and the ions meet: Pb²⁺ and I⁻ form yellow PbI₂(s), while K⁺ and NO₃⁻ stay dissolved. |
| `limiting` | Limiting reactant: 6 H₂ and 4 O₂ react until one runs out. |
| `lonepairs` | Lone pairs change the shape: CH₄, NH₃ and H₂O: 4 electron groups, three different shapes. |
| `mechanism` | Two-step mechanism: NO₃ is made in the slow step and used up in the fast one. |
| `metals` | Why metals bend and salts shatter: Hit a metal and a salt, then connect a battery. |
| `no2temp` | Temperature shifts an equilibrium: 2 NO₂ ⇌ N₂O₄ + heat in ice water and hot water. |
| `overwater` | Collecting a gas over water: The tube holds H₂ and a little water vapor. |
| `precipitation` | Precipitation: AgNO₃ + NaCl: Two solutions mix, AgCl(s) forms, and the spectator ions keep floating. |
| `reachequil` | Reaching equilibrium: The rates become equal, but both directions keep going. |
| `sigmapi` | Sigma and pi bonds: End-to-end and side-by-side overlap in C₂H₄. |
| `states` | Solid, liquid and gas: The same particles packed in place, sliding, and flying apart. |
| `sugarsalt` | Dissolving sugar vs salt: Salt splits into ions. Sugar stays as whole molecules. |
| `temprate` | Temperature and reaction rate: Hotter particles collide more often, and far more collisions get past Ea. |
| `thermaleq` | Thermal equilibrium: A hotter and a colder object touch: heat flows from hot to cold until both reach the same temperature. |
| `titrating` | Titration, particle by particle: Each OH⁻ turns one CH₃COOH into CH₃COO⁻. |
| `zinccopper` | Zinc in copper(II) sulfate: Watch each electron go from Zn to Cu²⁺. |

To add one: write `anims/<name>.js` (the format is described at the top of `anims/player.js`), add a
`<name>.jpg` picture, and list it in `anims/index.js`, `classes/local/anims.php` and the language packs.

## Install

Copy to `filter/chemsim` (under `public/` on Moodle 5.1+), visit
Site administration → Notifications, then enable "Chemistry simulations" in
Site administration → Plugins → Filters → Manage filters.

## License

GNU GPL v3 or later.
