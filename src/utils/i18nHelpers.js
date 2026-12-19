const FILTER_LABEL_KEYS = {
  'Brand': 'filter_label_Brand',
  'Gross weight, tons': 'filter_label_Gross_weight_tons',
  'Platform length, m': 'filter_label_Platform_length_m',
  'Wheel formula': 'filter_label_Wheel_formula',
  'Crane lifting capacity, tons': 'filter_label_Crane_lifting_capacity_tons',
  'Tank volume, l.': 'filter_label_Tank_volume_l',
  'Tanker type': 'filter_label_Tanker_type',
  'Flatbed platform type': 'filter_label_Flatbed_platform_type',
  'Platform type': 'filter_label_Platform_type',
  'CMU lifting capacity, tons': 'filter_label_CMU_lifting_capacity_tons',
};

const FILTER_OPTION_KEYS = {
  'up to 5.5': 'filter_opt_up_to_5_5',
  'up to 12': 'filter_opt_up_to_12',
  'up to 20': 'filter_opt_up_to_20',
  'over 20': 'filter_opt_over_20',
  'Vacuum tanker': 'filter_opt_Vacuum_tanker',
  'Food grade tanker': 'filter_opt_Food_grade_tanker',
  'Straight type': 'filter_opt_Straight_type',
};

const SPEC_VALUE_KEYS = {
  'Mech., 6-speed FAST GEAR 6J76T': 'specval_gb_mech_6_fg',
  'Mech., 16-speed ZF 16S2520T': 'specval_gb_mech_16_zf',
  'Mech., 9-speed ZF9': 'specval_gb_mech_9_zf9',
  'Auto., 12-speed': 'specval_gb_auto_12',
  'Mech., 5-speed': 'specval_gb_mech_5',
  'Mech., 9-speed': 'specval_gb_mech_9',
  'Manual 16-speed ZF 16S2520TO': 'specval_gb_manual_16_zfo',
  'Mechanical, 6-speed FAST GEAR 6J76T': 'specval_gbd_mech_6_fg',
  'Mechanical, 16-speed ZF 16S2520T': 'specval_gbd_mech_16_zf',
  'Mechanical, 9-speed ZF9': 'specval_gbd_mech_9_zf9',
  'Automatic, 12-speed Fast Gear F12|Z22DD+QHG50B-GM02184': 'specval_gbd_auto_12',
  'Mechanical, 5-speed': 'specval_gbd_mech_5',
  'Mechanical, 9-speed': 'specval_gbd_mech_9',
  'Manual, 16-speed ZF 16S2520TO': 'specval_gbd_manual_16_zfo',
  'WP4.1NQ190E50, 190 hp': 'specval_eng_190',
  'WP 12.430E50, 430 hp': 'specval_eng_430_sp',
  'Cummins ISB6.7 E5 250, 250 hp': 'specval_eng_250',
  'KAMAZ 910.12-450, 450 hp': 'specval_eng_450',
  'KAMAZ 580.10-120, 122 hp': 'specval_eng_122',
  'Cummins ISB6.7 E5 300, 215 hp': 'specval_eng_215',
  'WP12.430E50, 430 hp': 'specval_eng_430',
  'Welded frame structure made of open profiles. Consists of longitudinal spars and crossbeams, edging, and HOSSEN front wall profile. Galvanized cargo lashing rings in the platform edging profile (do not reduce loading width), 7 pcs on each side.': 'specval_pbase_7',
  'Welded frame structure made of open profiles. Consists of longitudinal spars and crossbeams, edging, and HOSSEN front wall profile. Galvanized cargo lashing rings in the platform edging profile (do not reduce loading width), 8 pcs on each side.': 'specval_pbase_8',
  'Welded frame structure made of open profiles. Consists of longitudinal spars and crossbeams, edging, and HOSSEN front wall profile. Galvanized cargo lashing rings in the platform edging profile (do not reduce loading width), 3 pcs on each side.': 'specval_pbase_3',
  'Welded frame construction made of open profiles. Consists of longitudinal side members and cross beams, edging and front wall of the HOSSEN profile. Galvanized cargo attachment loops in the edging profile (do not reduce platform loading width), 7 pcs on each side.': 'specval_pbase_7_alt',
  'Moisture-resistant plywood with anti-slip coating.': 'specval_floor_std',
  'Moisture-resistant plywood with anti-slip coating, 27 mm thick.': 'specval_floor_27',
  'Aluminum or galvanized steel drop sides, number of sections – 2 pcs per side, height 400 mm.': 'specval_side_2x400',
  'Aluminum or galvanized steel drop sides, number of sections – 2 pcs per side, height 600 mm. Opening angle – 180°. Quick-release posts 1 pc per side with aluminum locks.': 'specval_side_2x600_qr',
  'Aluminum or galvanized steel drop sides, number of sections – 2 pcs per side, height 400 mm. Opening angle – 180°. Sliding posts 2 pcs per side with aluminum locks.': 'specval_side_2x400_sl',
  'Aluminum drop sides, number of sections – 3 pcs per side, height 600 mm. Opening angle – 180°. Sliding posts 2 pcs per side with aluminum locks.': 'specval_side_3x600_sl',
  'Aluminum or galvanized steel drop sides, number of sections – 2 pcs per side, height 400 mm. Opening angle – 180°. Quick-release posts 1 pc per side with aluminum locks.': 'specval_side_2x400_qr',
  'Aluminum or steel galvanized sides, fold-down, section count – 2 pcs per side, height 600 mm. Side opening angle – 180°. Quick-release posts 1 pc per side with aluminum locks.': 'specval_side_2x600_alt',
  'Made of aluminum profile to the full height of the superstructure': 'specval_fwall_alu',
  'Made of aluminum profile for the full height of the superstructure': 'specval_fwall_alu',
  'Steel, height 2850 mm. Separate tarp sliding mechanism with aluminum guides on rollers: roof, sides. Hook-pole for sliding the roof with a mounting bracket on the right rear frame post. Three-row wooden lathing.': 'specval_frame_2850_std',
  'Steel, height 2200 mm. Separate tarp sliding mechanism with aluminum guides on rollers: roof, sides. Hook-pole for sliding the roof with a mounting bracket on the right rear frame post. Three-row wooden lathing. Removable roof crossbeam above the gates allows loading without height restrictions. Water-draining aluminum visor over rear gates. Galvanized rear and front posts.': 'specval_frame_2200_galv',
  'Steel, height 2850 mm. Separate tarp sliding mechanism with aluminum guides on rollers: roof, sides. Hook-pole for sliding the roof with a mounting bracket on the right rear frame post. Four-row wooden lathing. Removable roof crossbeam above the gates allows loading without height restrictions. Water-draining aluminum visor over rear gates. Galvanized rear and front posts.': 'specval_frame_2850_4row',
  'Steel, height 2800 mm. Separate tarp sliding mechanism with aluminum guides on rollers: roof, sides. Hook-pole for sliding the roof with a mounting bracket on the right rear frame post. Three-row wooden lathing. Removable roof crossbeam above the gates allows loading without height restrictions. Water-draining aluminum visor over rear gates. Galvanized rear and front posts.': 'specval_frame_2800_3row',
  'Steel, height 2200 mm. Separate tarp sliding mechanism with aluminum guides on rollers: roof, sides. Hook-pole for sliding the roof with a mounting bracket on the right rear frame post. Three-row wooden lathing. Removable roof crossbeam above the gates allows loading without height restrictions. Water-draining aluminum visor over rear gates.': 'specval_frame_2200_std',
  'Steel, height 2700 mm. Separate curtain sliding mechanism with aluminum roller guides: roof, side panels. Hook-pole for roof sliding with a mounting bracket on the right rear frame post. Three-row board lathing. Removable roof crossmember above the doors allows loading without height restrictions. Water-diverting aluminum visor over the rear doors. Rear and front posts are galvanized.': 'specval_frame_2700_alt',
  'Frame-type swing doors, outer coating reinforced plastic, inner moisture-resistant plywood 6 mm thick. Lockable in open position.': 'specval_doors_base',
  'Frame-type swing doors made of modular aluminum profile with concealed stainless steel hardware, 2 locking bars per door, 4 hinges per door. Lockable in open position.': 'specval_doors_alu_hidden',
  'Frame-type swing doors, outer coating reinforced plastic, inner moisture-resistant plywood 6 mm thick. Lockable in open position. Galvanized steel hardware, 2 locking bars per door, 4 hinges per door.': 'specval_doors_galv_2x4',
  'Frame-type swing doors, outer coating reinforced plastic, inner moisture-resistant plywood 6 mm thick. Lockable in open position. Stainless steel hardware with PUSH-type locks, 2 locking bars per door, 4 hinges per door.': 'specval_doors_push',
  'Frame-type swing doors, outer coating reinforced plastic, inner moisture-resistant plywood 6 mm thick. Lockable in open position. Galvanized steel hardware, 1 locking bar per door, 3 hinges per door.': 'specval_doors_galv_1x3',
  'Hinged frame-type doors made of assembled aluminum profile with hidden stainless steel hardware, 2 rods per door, 4 hinges per door. Fixable in open position.': 'specval_doors_alu_alt',
  'Fabric tarp, specific weight 650 g/m2. Roof tarp corner reinforcement. Horizontal tarp tensioners (ratchet) at the rear on both sides. Vertical tarp tensioners (tension lock with strap and hook) pitch 0.6 m. Removable front pole of the side curtain for easy backward sliding.': 'specval_tarp_06',
  'Fabric tarp, specific weight 650 g/m2. Roof tarp corner reinforcement. Horizontal tarp tensioners (ratchet) at the rear on both sides. Vertical tarp tensioners (tension lock with strap and hook) pitch 0.5 m. Removable front pole of the side curtain for easy backward sliding.': 'specval_tarp_05',
  'Fabric tarpaulin, specific weight 650 g/m². Roof tarpaulin reinforcement at corners. Horizontal tarpaulin tensioners (ratchet) at the rear on both sides. Vertical tarpaulin tensioners (tension lock with strap and hook) step 0.6 m. Removable front bar of the side curtain for easier movement backward.': 'specval_tarp_06_alt',
  'Plastic fenders, mudflaps. Side moisture-proof marker lights.': 'specval_equip_basic',
  'Plastic fenders, mudflaps. Side moisture-proof marker lights. Side protection from base chassis. Rear underrun protection device. Galvanized retractable ladder. Handrail for climbing onto the platform.': 'specval_equip_std',
  'Plastic fenders, energy-absorbing mudflaps. Side moisture-proof marker lights. Rear underrun bar from base chassis. Light signaling devices and reflective tape in accordance with vehicle operation requirements. Galvanized retractable ladder. Handrail for climbing onto the platform.': 'specval_equip_refl',
  'Plastic mudguards, mud flaps. Side moisture-proof clearance lights. Base chassis side protection. Rear protective device. Galvanized retractable ladder. Grab handle for climbing onto the platform.': 'specval_equip_alt',
};

export const getProductName = (t, product) => {
  if (!product) return '';
  return t(`prod_name_${product.slug}`, { defaultValue: product.name });
};

export const getProductTitle = (t, product) => {
  if (!product) return '';
  const localizedName = getProductName(t, product);
  return t(`prod_title_${product.slug}`, { defaultValue: localizedName || product.title });
};

export const getFilterLabel = (t, label) => {
  const key = FILTER_LABEL_KEYS[label];
  return key ? t(key, { defaultValue: label }) : label;
};

export const getFilterOption = (t, option) => {
  const key = FILTER_OPTION_KEYS[String(option)];
  return key ? t(key, { defaultValue: option }) : option;
};

export const getSpecValue = (t, value) => {
  if (typeof value !== 'string') return value;
  const key = SPEC_VALUE_KEYS[value];
  return key ? t(key, { defaultValue: value }) : value;
};

export const getNewsTitle = (t, article) => {
  if (!article) return '';
  return t(`news_${article.id}_title`, { defaultValue: article.title });
};

export const formatPhoneExt = (t, phone) => {
  if (!phone) return phone;
  return String(phone).replace('доб.', `${t('phoneExt')} `);
};
