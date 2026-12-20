// Public videos (sidebar > Public Videos). Free for every student, grouped by class.
// Each video is one self-contained HTML file in public/public-videos/ (animation + voice + captions).
// To add one: put the .html file in public/public-videos/ and add a line here, then deploy hosting.
const AS10 = (id, file, title, desc) => ({ id: 'pv-c10as-' + id, cls: 10, org: 'seba', med: 'Assamese', title, desc, file: 'c10-as-' + file + '.html' });   // only students locked to SEBA Class 10 Assamese medium see these
module.exports = [
  { id: 'pv-c10-sky-blue', cls: 10, title: 'Why is the sky blue?', desc: 'Sunlight, scattering aur sunset. 7 scenes, English voice + captions.', file: 'why-is-the-sky-blue.html' },
  AS10('linear-equations', 'linear-equations', 'সমীকৰণ মানেই ৰেখা', 'গণিত, অধ্যায় 3: ৰৈখিক সমীকৰণ আৰু ৰেখা। অসমীয়া কেপশ্বন সহ।'),
  AS10('parallel-lines', 'parallel-lines', 'সমান্তৰাল ৰেখা', 'গণিত, অধ্যায় 3: সমান্তৰাল ৰেখা আৰু সমাধান। অসমীয়া কেপশ্বন সহ।'),
  AS10('quadratic-parabola', 'quadratic-parabola', 'দ্বিঘাত সমীকৰণ আৰু পেৰাবোলা', 'গণিত: দ্বিঘাত সমীকৰণ আৰু পেৰাবোলা। অসমীয়া কেপশ্বন সহ।'),
  AS10('ap-sum', 'ap-sum', 'সমান্তৰ প্ৰগতিৰ যোগফল', 'গণিত, অধ্যায় 5: সমান্তৰ প্ৰগতিৰ যোগফল। অসমীয়া কেপশ্বন সহ।'),
  AS10('distance-formula', 'distance-formula', 'দূৰত্ব সূত্ৰ', 'গণিত, অধ্যায় 7: দূৰত্ব সূত্ৰ। অসমীয়া কেপশ্বন সহ।'),
  AS10('cylinder-csa', 'cylinder-csa-3d', 'চোঙাৰ বক্ৰপৃষ্ঠৰ কালি (3D)', 'গণিত: চোঙাৰ বক্ৰপৃষ্ঠৰ কালি, 3D। অসমীয়া কেপশ্বন সহ।'),
  AS10('cone-volume', 'cone-volume-3d', 'শংকুৰ আয়তন (3D)', 'গণিত: শংকুৰ আয়তন, 3D। অসমীয়া কেপশ্বন সহ।'),
  AS10('concave-mirror', 'concave-mirror', 'অৱতল দাপোণৰ প্ৰতিবিম্ব', 'বিজ্ঞান: অৱতল দাপোণত প্ৰতিবিম্ব। অসমীয়া কেপশ্বন সহ।'),
];
