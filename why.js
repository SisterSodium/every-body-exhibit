// The Every Body Exhibit - "Why it matters for medicine", one entry per structure.
// k: 'known' = a documented difference or care gap
//    'open'  = we have not found solid sex-specific research yet (an invitation, not a claim)
// t: what is known (or honestly, what is not).  q: a question worth studying.
// General educational notes drawn from published research. Not medically reviewed. Not medical advice.
// Corrections and sources are welcome: this file is meant to grow one structure at a time.
const OPEN_T = "We have not yet found strong published research on how this structure differs in female bodies. That can mean the difference is small, or that nobody has looked closely.";
const WHYX = {
// ---------- skin and whole skeleton
skin:{k:'known',t:"About nine in ten people with lupus are female, and several other immune-linked skin conditions follow the same pattern. Skin is also a route for medicine: patches deliver hormones, pain relief and nicotine through it.",q:"Skin thickness and the fat layer beneath it differ on average. How well were skin patches tested across sexes, ages and skin tones?"},
skeleton_ct_full:{k:'known',t:"Bone density peaks lower on average in female bodies and drops quickly in the years after menopause. Roughly one in two female adults over 50 is expected to break a bone because of osteoporosis.",q:"Routine bone-density screening usually starts at 65. How much loss has already happened by then, and who is missed?"},
// ---------- head, chest wall, shoulder, arm
skull:{k:'known',t:"Jaw-joint (TMJ) disorders are diagnosed far more often in female patients. In sports played by both sexes, studies report higher concussion rates and longer recovery in female athletes.",q:"Most helmet and head-impact research used male subjects. What changes when neck strength and head size are measured in female athletes?"},
sternum:{k:'known',t:"This is the bone you press on during CPR. Studies of cardiac arrests in public places find that female patients are less likely to receive CPR from a bystander, and most training manikins have a flat chest.",q:"Does training on manikins with breasts change whether people step in? Early studies are under way."},
costal_cartilages:{k:'known',t:"With age, this cartilage hardens in different patterns in female and male bodies. The difference is clear enough on X-ray that forensic scientists use it to help estimate sex.",q:"Does the pattern change chest-wall stiffness, breathing, or how the chest responds to CPR and surgery? We found very little on this."},
rib:{k:'open',t:"Rib-cage shape and volume differ on average for the same height, but we have not found strong research on what that means for rib fractures, healing, or seat-belt and airbag design.",q:"How do rib injuries from seat belts differ by body shape, and are restraint systems tested for it?"},
clavicula:{k:'open',t:"Collarbones are shorter and less curved on average in female bodies. Fracture plates come in shapes based on bone surveys, and we could not confirm how well those surveys covered female bones.",q:"Do off-the-shelf collarbone plates fit female anatomy as well, and does fit change healing or the need for removal?"},
scapula:{k:'open',t:OPEN_T+" The shoulder socket on this bone is smaller on average, which matters for shoulder-replacement sizing.",q:"Do shoulder-replacement outcomes differ when the implant is sized to a smaller socket?"},
humerus:{k:'known',t:"A break at the top of this bone, near the shoulder, is one of the classic fragile-bone fractures. Most of them happen in older female patients after a simple fall.",q:"After this fracture, how often is the underlying bone loss actually tested and treated?"},
forearm_bones:{k:'known',t:"A broken wrist (the end of the radius) is often the first warning sign of thinning bone, and it frequently happens in the years just after menopause.",q:"Studies suggest most people who break a wrist this way never get a bone-density check. What would close that gap?"},
hand_bones:{k:'known',t:"Osteoarthritis of the finger joints is more common in female bodies and often begins around menopause. Carpal tunnel syndrome at the wrist is also diagnosed more often.",q:"Why does hand arthritis so often start around menopause? The role of hormones is still being worked out."},
// ---------- spine and pelvis
vertebrae_C:{k:'known',t:"In car crashes, female occupants have a higher risk of whiplash injury to the neck. For decades the standard crash-test dummy was built on an average male body.",q:"What do seats and head restraints look like when they are designed and tested for a female neck from the start?"},
vertebrae_T:{k:'known',t:"Spinal curves that need treatment (scoliosis) are far more common in girls than boys. Later in life, compression fractures from thin bone are common here and many are never diagnosed.",q:"Why do curves progress more often in girls? There is still no agreed answer."},
vertebrae_L:{k:'known',t:"The lower spine in female bodies is shaped to carry a pregnancy: the inward curve is spread over more vertebrae, which lets the body lean back safely as the belly grows.",q:"How should this built-in difference change the way lower-back pain is studied and treated?"},
sacrum:{k:'known',t:"The sacrum is shorter and wider on average in female bodies and forms the back wall of the birth canal. Stress fractures of the sacrum from thin bone happen mostly in older female patients and are easy to miss on a plain X-ray.",q:"How many cases of unexplained low-back or buttock pain in older patients are missed sacral fractures?"},
coccyx:{k:'known',t:"Tailbone pain is reported about five times more often in female patients. Childbirth and the shape and mobility of the tailbone are among the suggested reasons.",q:"There is very little trial evidence on treatment. Which treatments actually work, and for whom?"},
hip:{k:'known',t:"About three in four hip fractures happen in female patients. The pelvis is also wider and shaped differently, and hip dysplasia is diagnosed more often.",q:"Some hip-implant designs have failed more often in female patients. Are new implants tested on enough female anatomy before release?"},
femur:{k:'known',t:"The neck of this bone is where most hip fractures occur. The thigh bones also angle inward more from a wider pelvis, which changes the forces at the knee.",q:"How much of the higher rate of knee problems traces back to this angle, and how much to other causes?"},
// ---------- leg
patella:{k:'known',t:"Pain behind the kneecap (patellofemoral pain) is reported about twice as often in female patients, especially runners and military recruits.",q:"Which matters more for prevention: hip strength, alignment, or training load? Studies disagree."},
knee:{k:'known',t:"In sports played by both sexes, female athletes tear the ACL several times more often. Knee osteoarthritis is also more common in female bodies.",q:"Anatomy, hormones, training access and even boot and pitch design are all being studied. No single cause has been agreed."},
tibia:{k:'known',t:"Stress fractures of the shin are more common in female athletes and military recruits, and are linked to not getting enough energy for the training load.",q:"How early can low energy availability be spotted, before bone is damaged?"},
fibula:{k:'open',t:OPEN_T+' The fibula is the thin outer bone of the lower leg, and surgeons often borrow it for bone grafts.',q:"Ankle fractures in older adults often involve this bone. Does bone loss change how they should be fixed?"},
foot_bones:{k:'known',t:"Bunions are far more common in female feet. Footwear plays a part, and so do joint flexibility and foot shape.",q:"How much is the shoe and how much is the foot? Long-term studies that separate the two are rare."},
// ---------- heart and vessels
heart:{k:'known',t:"Heart attacks in female patients are more often missed or treated later. Two conditions are seen mostly in female patients: a sudden tear in a heart artery (SCAD) and stress-related broken-heart syndrome.",q:"Female participants are still a minority in many heart trials. What do we not yet know because of that?"},
aorta:{k:'known',t:"A bulge in the belly section of this artery (an aneurysm) is less common in female bodies, but when it happens it tends to grow faster and burst at a smaller size. The usual size threshold for surgery came from studies of men.",q:"Should the size at which surgery is offered be scaled to the person's own body? Researchers are testing size indexes for this."},
superior_vena_cava:{k:'open',t:OPEN_T+" Long-term lines for chemotherapy and dialysis sit in this vein.",q:"Do line complications and clot rates differ with a smaller vein?"},
inferior_vena_cava:{k:'known',t:"Late in pregnancy the uterus can press on this vein when lying flat on the back, lowering blood return to the heart. It is why pregnant patients are tilted to the side during surgery and resuscitation.",q:"How does this compression vary between people, and can it be predicted?"},
pulmonary_vein:{k:'known',t:"Abnormal heartbeats in atrial fibrillation often start where these veins join the heart. Studies report that female patients with atrial fibrillation have a higher stroke risk and are referred for ablation treatment later.",q:"Why are referrals later, and does earlier treatment change outcomes?"},
portal_vein_and_splenic_vein:{k:'open',t:OPEN_T+' These veins carry blood from the gut and spleen to the liver.',q:"Pregnancy and estrogen change clotting. How does that affect clots in the portal vein?"},
iliac_artery:{k:'known',t:"These arteries are narrower on average in female bodies. Devices passed through them to repair the aorta were designed around larger vessels, and fewer female patients qualify for that less invasive repair.",q:"What do lower-profile devices change for access and complications?"},
iliac_vena:{k:'known',t:"The left iliac vein can be squeezed by the artery crossing over it, causing leg clots; this is diagnosed more often in female patients. Enlarged pelvic veins are also an under-recognised cause of long-term pelvic pain.",q:"How many people with chronic pelvic pain have a vein problem that was never looked for?"},
blood_vessels:{k:'known',t:"Pregnancy and estrogen-containing medicines raise the risk of blood clots. Disease of the heart's smallest vessels, which a standard angiogram cannot see, is found more often in female patients with chest pain.",q:"Which tests best find small-vessel disease, and which treatments help?"},
// ---------- airways and lungs
lung:{k:'known',t:"Among people who get lung cancer without ever smoking, most are female. Chronic lung disease (COPD) is also more likely to be missed in female patients.",q:"Why are never-smokers who get lung cancer so often female? Hormones, genes and air exposure are all being studied."},
trachea:{k:'known',t:"The windpipe is narrower on average in female bodies, so smaller breathing tubes are used during anesthesia.",q:"How often is the tube still too large, and does that explain higher rates of sore throat and voice change after surgery?"},
bronchi:{k:'known',t:"Asthma is more common in boys during childhood, then flips after puberty. Adult female patients have more severe asthma and more hospital stays, and some notice symptoms change with the menstrual cycle.",q:"What is it about puberty that reverses the pattern?"},
// ---------- digestive
esophagus:{k:'known',t:"The most common esophagus cancer in the United States is several times less common in female bodies. Something appears to be protective.",q:"What is protecting female bodies here, and could it be used to prevent the disease in everyone?"},
stomach:{k:'known',t:"Gastroparesis, where the stomach empties too slowly, is diagnosed mostly in female patients; in clinic studies they are roughly three in four of those affected.",q:"Why? The cause is unknown in many cases, and treatment options are limited."},
duodenum:{k:'open',t:OPEN_T+" Many medicines are absorbed here and just beyond.",q:"Does the speed of emptying into the duodenum change how quickly medicines act in female bodies?"},
small_bowel:{k:'known',t:"Celiac disease, which damages the lining of the small intestine, is diagnosed about twice as often in female patients.",q:"Is it truly more common, or are male patients tested less? Screening studies hint at both."},
colon:{k:'known',t:"The colon is longer on average in female bodies, which can make colonoscopy harder to complete. Irritable bowel syndrome is diagnosed more often, and colon cancers are more often on the right side, where they are harder to spot.",q:"Should screening methods or schedules differ? This is still debated."},
liver:{k:'known',t:"The liver is damaged by alcohol at lower amounts in female bodies. Autoimmune liver diseases are also strongly female: about nine in ten people with primary biliary cholangitis are.",q:"The liver clears most medicines. How many dose recommendations were set mainly from male data?"},
pancreas:{k:'known',t:"One type of pancreatic cyst (a mucinous cystic neoplasm) is found almost only in female patients, and its tissue resembles ovarian tissue.",q:"Why would ovary-like tissue appear in the pancreas? The origin is still unexplained."},
spleen:{k:'open',t:OPEN_T+" The spleen is part of the immune system, and immune diseases differ strongly by sex.",q:"Does the spleen behave differently in the autoimmune diseases that mostly affect female patients?"},
// ---------- urinary
kidney:{k:'known',t:"Chronic kidney disease is more common in female bodies. Yet studies find female patients are less likely to be put on the transplant list or receive a kidney, while they are the majority of living kidney donors.",q:"Where in the pathway does access drop off: diagnosis, referral, or evaluation?"},
ureter:{k:'known',t:"Each ureter passes right beneath the artery of the uterus. That close crossing makes it the structure most at risk of accidental injury during pelvic surgery such as hysterectomy.",q:"Which mapping or imaging methods best protect the ureter during surgery?"},
urinary_bladder:{k:'known',t:"Bladder infections are far more common in female bodies. Bladder cancer is less common, but it tends to be found later in female patients, often after blood in the urine was first treated as an infection.",q:"How long does that detour delay diagnosis, and what would shorten it?"},
// ---------- reproductive and breast
uterus:{k:'known',t:"Endometriosis, where tissue like the uterus lining grows elsewhere, takes around seven years on average to be diagnosed. Fibroids, growths in the uterus wall, are very common by age 50.",q:"There is still no simple test for endometriosis. What would one look like?"},
ovary:{k:'known',t:"There is no reliable screening test for ovarian cancer, so it is usually found late. Polycystic ovary syndrome is one of the most common hormone conditions and often goes undiagnosed for years.",q:"What early signal could a screening test use?"},
fallopian_tube:{k:'known',t:"Research over the last twenty years shows that many of the most common and serious ovarian cancers actually begin in the fallopian tube, not the ovary.",q:"If it starts in the tube, can it be found or prevented there? This is an active area of study."},
breast_adipose_tissue:{k:'known',t:"The mix of fat and gland in the breast varies widely between people and changes with age. Fat looks dark on a mammogram, so cancers are easier to see in fattier breasts.",q:"How should screening adapt to each person's tissue mix?"},
breast_glandular_tissue:{k:'known',t:"Dense glandular tissue looks white on a mammogram, the same as a tumor, so cancers can hide in it. Dense tissue is also linked to a higher cancer risk.",q:"Which extra imaging (ultrasound, MRI) helps most for dense breasts, and who should be offered it?"},
// ---------- immune and hormone organs
thymus:{k:'known',t:"The thymus trains immune cells. In myasthenia gravis, a disease of muscle weakness that starts in younger adults mostly in female patients, the thymus is often overactive and removing it can help.",q:"Roughly four in five people with autoimmune disease are female. What role does early immune training in the thymus play?"},
tonsils:{k:'open',t:OPEN_T+' Tonsils are some of the first immune tissue to meet whatever is breathed in or swallowed.',q:"Immune responses to infection and vaccines differ by sex. Do the tonsils, a first line of defense, show it?"},
thyroid:{k:'known',t:"Thyroid disease is several times more common in female bodies, and thyroid needs rise during pregnancy.",q:"Why is the thyroid such a frequent target of the immune system in female bodies?"},
adrenal:{k:'known',t:"Cushing syndrome (too much cortisol) and autoimmune adrenal failure are both diagnosed more often in female patients.",q:"Early symptoms such as tiredness and weight change are easy to dismiss. How long does diagnosis usually take?"},
// ---------- eye, brain, nerves
eye:{k:'known',t:"Dry eye disease is about twice as common in female patients and rises after menopause. Worldwide, more female than male people live with vision loss.",q:"How much of the vision-loss gap is biology and how much is access to eye care?"},
brain:{k:'known',t:"Close to two in three people living with Alzheimer disease in the United States are female. Migraine is two to three times more common, and stroke outcomes are worse on average.",q:"Living longer does not fully explain the Alzheimer gap. What else does?"},
spinal_cord:{k:'known',t:"Multiple sclerosis, which damages the insulation of nerve fibers in the brain and spinal cord, is about three times more common in female bodies, and the gap has widened over recent decades.",q:"Why is the gap growing? That points to something in the environment or in life patterns, and it is not yet known what."},
peripheral_nerves:{k:'known',t:"Long-term pain conditions are more common in female patients, yet for decades most laboratory pain research used male animals only.",q:"Pain signalling may use different immune cells in female and male bodies. What does that mean for pain medicines?"},
// ---------- muscles
autochthon:{k:'open',t:OPEN_T+" These deep back muscles hold the spine upright.",q:"How do these muscles adapt through pregnancy and after it, and does that predict later back pain?"},
gluteus_maximus:{k:'known',t:"The fat layer over this muscle is thicker on average in female bodies. Imaging studies found that many injections meant for the muscle end in fat instead, which can change how a medicine is absorbed.",q:"Should needle length be chosen per person? Some hospitals already do."},
gluteus_medius:{k:'known',t:"Pain on the outer hip is most often a problem with this muscle's tendon, and it mainly affects female patients over 40.",q:"Is it the wider pelvis, hormones after menopause, or both?"},
gluteus_minimus:{k:'known',t:"Tears in this small tendon are found together with gluteus medius tears, mostly in older female patients, and were long mislabelled as bursitis.",q:"How many people treated for hip bursitis actually have a tendon tear?"},
iliopsoas:{k:'open',t:OPEN_T+" This muscle crosses the front of the hip and lies against the pelvic organs.",q:"Can tightness or injury here be mistaken for pelvic or gynecologic pain, and how often?"},
muscle:{k:'known',t:"Muscle makes up a smaller share of body weight on average in female bodies, and fat a larger share. Since many medicines spread through one or the other, the same dose can act differently.",q:"How many doses are still set by weight alone?"}
};
// same entry for grouped pieces of the same bones
WHYX.lower_leg_foot_bones=WHYX.foot_bones;WHYX.rib_pieces=WHYX.rib;WHYX.upper_rib_pieces=WHYX.rib;

const WHY_TAG={known:['Documented difference','wk'],open:['Open question: research needed','wo'],sys:['System note: no entry for this structure yet','ws']};

function whyKey(structure){
  if(!structure)return null;
  let s=structure.replace(/^(hra|ref)_/,'');
  if(WHYX[s])return s;
  let m=s.match(/^vertebrae_([CTL])\d+$/);if(m)return 'vertebrae_'+m[1];
  if(/^rib_/.test(s))return 'rib';
  if(/^lung_/.test(s))return 'lung';
  if(/^breast_(left|right)_/.test(s))return s.replace(/_(left|right)_/,'_');
  let a=s.replace(/_(left|right)$/,'');if(WHYX[a])return a;
  a=s.replace(/_(left|right)_/,'_');if(WHYX[a])return a;
  return null;
}
// p: a part {organ, structure, system}. Returns {k,t,q,key}
function whyX(p){
  const key=whyKey(p.organ)||whyKey(p.structure);
  if(key)return Object.assign({key:key},WHYX[key]);
  return {key:null,k:'sys',t:(typeof whyFor==='function'?whyFor(p.system):''),q:"Nobody has written this one yet. If you study this structure, tell us what should be here."};
}
