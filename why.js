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
vertebrae_C:{k:'known',t:"In car crashes, female occupants have up to three times the risk of whiplash injury to the neck in similar crashes. For decades the standard crash-test dummy was built on an average male body.",q:"What do seats and head restraints look like when they are designed and tested for a female neck from the start?"},
vertebrae_T:{k:'known',t:"Spinal curves that need treatment (scoliosis) are far more common in girls than boys. Later in life, compression fractures from thin bone are common here and many are never diagnosed.",q:"Why do curves progress more often in girls? There is still no agreed answer."},
vertebrae_L:{k:'known',t:"The lower spine in female bodies is shaped to carry a pregnancy: the inward curve is spread over more vertebrae, which lets the body lean back safely as the belly grows.",q:"How should this built-in difference change the way lower-back pain is studied and treated?"},
sacrum:{k:'known',t:"The sacrum is shorter and wider on average in female bodies and forms the back wall of the birth canal. Stress fractures of the sacrum from thin bone happen mostly in older female patients and are easy to miss on a plain X-ray.",q:"How many cases of unexplained low-back or buttock pain in older patients are missed sacral fractures?"},
coccyx:{k:'known',t:"Tailbone pain is reported about five times more often in female patients. Childbirth and the shape and mobility of the tailbone are among the suggested reasons.",q:"There is very little trial evidence on treatment. Which treatments actually work, and for whom?"},
hip:{k:'known',t:"About three in four hip fractures happen in female patients. The pelvis is also wider and shaped differently, and hip dysplasia is diagnosed more often.",q:"Some hip-implant designs have failed more often in female patients. Are new implants tested on enough female anatomy before release?"},
femur:{k:'known',t:"The neck of this bone is where most hip fractures occur. The thigh bones also angle inward more from a wider pelvis, which changes the forces at the knee.",q:"How much of the higher rate of knee problems traces back to this angle, and how much to other causes?"},
// ---------- leg
patella:{k:'known',t:"Pain behind the kneecap (patellofemoral pain) is reported about twice as often in female patients, especially runners and military recruits.",q:"Which matters more for prevention: hip strength, alignment, or training load? Studies disagree."},
knee:{k:'known',t:"In sports played by both sexes, female athletes tear the ACL more often. Estimates range from about 1.7 times to 8 times, depending on the sport and on how playing time is counted. Knee osteoarthritis is also more common in female bodies.",q:"Some researchers argue part of the gap comes from unequal training time, staffing and facilities, not anatomy. How much is biology and how much is resources?"},
tibia:{k:'known',t:"Stress fractures of the shin are more common in female athletes and military recruits, and are linked to not getting enough energy for the training load.",q:"How early can low energy availability be spotted, before bone is damaged?"},
fibula:{k:'open',t:OPEN_T+' The fibula is the thin outer bone of the lower leg, and surgeons often borrow it for bone grafts.',q:"Ankle fractures in older adults often involve this bone. Does bone loss change how they should be fixed?"},
foot_bones:{k:'known',t:"Bunions are far more common in female feet. Footwear plays a part, and so do joint flexibility and foot shape.",q:"How much is the shoe and how much is the foot? Long-term studies that separate the two are rare."},
// ---------- heart and vessels
heart:{k:'known',t:"Heart attacks in female patients are more often missed or treated later. Two conditions are seen mostly in female patients: a sudden tear in a heart artery (SCAD) and stress-related broken-heart syndrome.",q:"Female participants are still a minority in many heart trials. What do we not yet know because of that?"},
aorta:{k:'known',t:"A bulge in the belly section of this artery (an aneurysm) is less common in female bodies, but when it happens it tends to grow faster and burst at a smaller size. The usual size threshold for surgery came from studies of men.",q:"Should the size at which surgery is offered be scaled to the person's own body? Researchers are testing size indexes for this."},
superior_vena_cava:{k:'open',t:OPEN_T+" Long-term lines for chemotherapy and dialysis sit in this vein.",q:"Do line complications and clot rates differ with a smaller vein?"},
inferior_vena_cava:{k:'known',t:"Late in pregnancy the uterus can press on this vein when lying flat on the back, lowering blood return to the heart. It is why pregnant patients are tilted to the side during surgery and resuscitation.",q:"How does this compression vary between people, and can it be predicted?"},
pulmonary_vein:{k:'known',t:"Abnormal heartbeats in atrial fibrillation often start where these veins join the heart. The procedure that treats it works around these veins, and studies report female patients are referred for it later and less often.",q:"Why are referrals later, and does earlier treatment change outcomes?"},
portal_vein_and_splenic_vein:{k:'open',t:OPEN_T+' These veins carry blood from the gut and spleen to the liver.',q:"Pregnancy and estrogen change clotting. How does that affect clots in the portal vein?"},
iliac_artery:{k:'known',t:"These arteries are narrower on average in female bodies. Devices passed through them to repair the aorta were designed around larger vessels, and fewer female patients qualify for that less invasive repair.",q:"What do lower-profile devices change for access and complications?"},
iliac_vena:{k:'known',t:"The left iliac vein can be squeezed by the artery crossing over it, causing leg clots; this is diagnosed more often in female patients. Enlarged pelvic veins are also an under-recognised cause of long-term pelvic pain.",q:"How many people with chronic pelvic pain have a vein problem that was never looked for?"},
blood_vessels:{k:'known',t:"Pregnancy and estrogen-containing medicines raise the risk of blood clots. Disease of the heart's smallest vessels, which a standard angiogram cannot see, is found more often in female patients with chest pain.",q:"Which tests best find small-vessel disease, and which treatments help?"},
// ---------- airways and lungs
lung:{k:'known',t:"In the United States about 16 in 100 female lung-cancer patients never smoked, compared with about 10 in 100 male patients. Chronic lung disease (COPD) is also more likely to be missed in female patients.",q:"Why are never-smokers who get lung cancer so often female? Hormones, genes and air exposure are all being studied."},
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
spinal_cord:{k:'known',t:"Multiple sclerosis, which damages the insulation of nerve fibers in the brain and spinal cord, is two to three times more common in female bodies. The ratio was close to even a century ago and has widened steadily since.",q:"Why is the gap growing? That points to something in the environment or in life patterns, and it is not yet known what."},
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
  if(/^papillary_muscle/.test(s))return 'papillary_muscle';
  let m=s.match(/^vertebrae_([CTL])\d+$/);if(m)return 'vertebrae_'+m[1];
  if(/^rib_/.test(s))return 'rib';
  if(/^lung_/.test(s))return 'lung';
  if(/^breast_(left|right)_/.test(s))return s.replace(/_(left|right)_/,'_');
  let a=s.replace(/_(left|right)$/,'');if(WHYX[a])return a;
  a=s.replace(/_(left|right)_/,'_');if(WHYX[a])return a;
  a=s.replace(/^(left|right)_/,'');if(WHYX[a])return a;
  a=s.replace(/_[lr]$/,'');if(WHYX[a])return a;
  return null;
}
// p: a part {organ, structure, system}. Returns {k,t,q,key}
function whyX(p){
  const key=whyKey(p.structure)||whyKey(p.organ);
  if(key)return Object.assign({key:key,src:WHY_SRC[key]||null},WHYX[key]);
  return {key:null,src:null,k:'sys',t:(typeof whyFor==='function'?whyFor(p.system):''),q:"Nobody has written this one yet. If you study this structure, tell us what should be here."};
}

// ---------- parts inside the heart, and a few named vessels and regions (added in the second pass)
Object.assign(WHYX,{
left_ventricle:{k:'known',t:"There are two main kinds of heart failure. In one the left ventricle is too weak to pump; in the other it pumps normally but is too stiff to fill. The stiff kind is the more common one in female patients, and for decades most heart-failure drug trials targeted the weak kind.",q:"What makes the left ventricle stiffen, and why more often in female hearts after menopause?"},
right_ventricle:{k:'known',t:"High pressure in the lung arteries (pulmonary arterial hypertension) strains this chamber. It is diagnosed several times more often in female patients, yet they tend to live longer with it than male patients do.",q:"Researchers call this the estrogen paradox. Why would the same hormone raise the risk and improve survival?"},
left_cardiac_atrium:{k:'known',t:"Atrial fibrillation lets blood pool in this chamber and form clots that can cause a stroke. For years the standard stroke-risk score added a point simply for being female; newer guidelines are moving away from that.",q:"Is the extra stroke risk biological, or does it come from later diagnosis and treatment?"},
right_cardiac_atrium:{k:'known',t:"The heart's natural pacemaker sits in the wall of this chamber. Resting heart rate is a few beats per minute faster on average in female bodies.",q:"Why is it faster? Heart size explains part of it, but not all."},
interventricular_septum:{k:'known',t:"The electrical signal travels down this wall to both ventricles. The time the ventricles take to reset between beats (the QT interval) is longer on average in female hearts, and most cases of a dangerous drug-triggered rhythm are in female patients.",q:"Many common medicines lengthen the QT interval. How many were tested with that difference in mind?"},
aortic_valve:{k:'known',t:"When this valve narrows with age, female hearts tend to build up more scar tissue and less calcium for the same degree of narrowing. Because CT scans measure calcium, the cut-off scores had to be set lower for female patients.",q:"Female patients are still referred for valve replacement later. Do symptoms get read differently?"},
mitral_valve:{k:'known',t:"A floppy mitral valve (prolapse) is diagnosed more often in female patients, and so is narrowing of this valve after rheumatic fever. Studies report they are referred for valve surgery at a later stage.",q:"Surgery guidelines use heart-size thresholds. Should those be scaled to body size?"},
tricuspid_valve:{k:'known',t:"A leaking tricuspid valve was long called the forgotten valve problem. Studies find significant leaks more often in older female patients.",q:"New catheter repairs are arriving. Are enough female patients in the trials, given they are most of those affected?"},
pulmonary_valve:{k:'open',t:OPEN_T+" This valve lets blood out to the lungs and is the one most often affected by heart defects present from birth.",q:"How do adults who had this valve repaired in childhood fare through pregnancy?"},
papillary_muscle:{k:'open',t:OPEN_T+" These small muscles hold the valve flaps closed against the force of each beat.",q:"In stress-related broken-heart syndrome, seen mostly in female patients, part of the ventricle balloons. What happens to these muscles?"},
left_coronary_artery:{k:'known',t:"Heart arteries are narrower on average in female bodies, even allowing for body size. In younger female patients a heart attack is more often caused by the surface of a plaque wearing away than by a plaque bursting open.",q:"Standard tests were built to find the bursting kind. What is the best way to find the other?"},
left_anterior_descending_artery:{k:'known',t:"This is the artery most often involved in SCAD, a sudden tear in the artery wall. About nine in ten people who have a SCAD are female, many of them young and otherwise healthy, some shortly after giving birth.",q:"What weakens the artery wall? Hormones and connective tissue are both being studied."},
left_circumflex_artery:{k:'open',t:OPEN_T+" This artery wraps around the back of the heart, where problems are harder to see on a standard heart tracing.",q:"Are heart attacks in this artery missed more often in female patients, whose symptoms are already more often misread?"},
right_coronary_artery:{k:'known',t:"When blocked heart arteries are bypassed with surgery, female patients have had a higher risk of dying soon after the operation in study after study.",q:"Smaller arteries are one suggested reason, later referral another. A trial enrolling only female patients is now testing which grafts work best."},
coronary_sinus:{k:'known',t:"Wires for a special pacemaker that re-times the heartbeat are threaded through this vein. Studies find female patients benefit more from that treatment on average, yet receive it less often.",q:"The rules for who qualifies use a single cut-off on the heart tracing. Should it be lower for smaller hearts?"},
uterine_artery:{k:'known',t:"Blood flow through these arteries rises more than tenfold during pregnancy. Each one crosses directly over a ureter on its way to the uterus.",q:"Poor remodelling of these arteries in early pregnancy is linked to pre-eclampsia. Can it be predicted early enough to act?"},
uterine_vein:{k:'open',t:OPEN_T+" These veins drain the uterus into the internal iliac veins.",q:"Enlarged pelvic veins are a suspected cause of long-term pelvic pain. How often are these veins involved?"},
renal_artery:{k:'known',t:"Fibromuscular dysplasia, a condition where the artery wall grows abnormally and narrows, most often affects these arteries. Around nine in ten people diagnosed with it are female.",q:"It can cause high blood pressure in young adults and is often found years late. What should prompt a scan?"},
cervix:{k:'known',t:"Cervical cancer is one of the most preventable cancers, through HPV vaccination and screening. Most deaths from it now happen where those are hardest to get.",q:"Self-collected HPV tests are being rolled out. Do they reach people who were not being screened?"}
});
// ---- entries for structures added when the CT was re-segmented the right way up
Object.assign(WHYX,{
gallbladder:{k:'known',t:"Gallstones are two to three times more common in female bodies, and the risk rises with pregnancy and with estrogen.",q:"Gallbladder attacks are sometimes read as indigestion or anxiety. How long does the right diagnosis take?"},
subclavian_artery:{k:'known',t:"Thoracic outlet syndrome, where the artery, vein or nerves are squeezed between the collarbone and first rib, is diagnosed several times more often in female patients.",q:"There is no single agreed test for it. What would a reliable one look like?"},
common_carotid_artery:{k:'known',t:"Operations to clear a narrowed carotid artery were tested in trials where most participants were male, and the benefit measured for female patients was smaller.",q:"Who actually benefits from the operation, and who does better with medicine alone?"},
brachiocephalic_vein:{k:'open',t:OPEN_T+" Pacemaker wires and long-term lines pass through this vein.",q:"Do wires and lines block this vein more often when it is narrower?"},
atrial_appendage:{k:'known',t:"Devices that seal off this pouch to prevent strokes are increasingly used. Registry studies report more complications from the procedure in female patients.",q:"Are the devices and delivery tools sized for smaller hearts?"}
});
WHYX.thyroid_gland=WHYX.thyroid;WHYX.adrenal_gland=WHYX.adrenal;
// a rough tally the README and the audit can read
const WHY_SRC={
aorta:[["Lo et al., J Vasc Surg 2013","https://pmc.ncbi.nlm.nih.gov/articles/PMC3633660"],["Ulug et al., Lancet 2017","https://pmc.ncbi.nlm.nih.gov/articles/PMC5483509"]],
iliac_artery:[["Ulug et al., Lancet 2017","https://pmc.ncbi.nlm.nih.gov/articles/PMC5483509"]],
sternum:[["Duke University School of Medicine, 2024","https://medschool.duke.edu/news/no-matter-where-they-live-women-are-less-likely-get-bystander-cpr"],["American Heart Association News, 2020","https://www.heart.org/en/news/2020/11/23/why-people-fear-performing-cpr-on-women-and-what-to-do-about-it"]],
fallopian_tube:[["Labidi-Galy et al., Nat Commun 2017","https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5653668/"],["U.S. National Cancer Institute, 2017","https://www.cancer.gov/news-events/cancer-currents-blog/2017/ovarian-cancer-fallopian-tube-origins"]],
stomach:[["Jung et al., Gastroenterology 2009","https://pmc.ncbi.nlm.nih.gov/articles/PMC2705939/table/T1"]],
kidney:[["Katz-Greenberg and Shah, Semin Nephrol 2022","https://pmc.ncbi.nlm.nih.gov/articles/PMC10065984"]],
coccyx:[["Curr Rev Musculoskelet Med 2008","https://link.springer.com/article/10.1007/s12178-008-9028-1"],["Lirette et al., Ochsner J 2014","https://pmc.ncbi.nlm.nih.gov/articles/PMC3963058"]],
uterus:[["University of York, 2024 (diagnosis delay)","https://www.york.ac.uk/news-and-events/news/2024/research/diagnosis-endometriosis-delay/"]],
hip:[["International Osteoporosis Foundation","https://www.osteoporosis.foundation/Epidemiology"]],
skin:[["U.S. Office on Women's Health","https://womenshealth.gov/lupus"]],
knee:[["Montalvo et al., Br J Sports Med 2019","https://pmc.ncbi.nlm.nih.gov/articles/PMC6561829"],["Harvard Gazette, 2024","https://news.harvard.edu/gazette/story/2024/12/real-reason-acl-injury-rate-is-higher-for-women-athletes"]],
brain:[["Alzheimer's Association","https://www.alz.org/alzheimers-dementia/what-is-alzheimers/women-and-alzheimer-s"]],
spinal_cord:[["Alonso and Hernan, Neurology 2008","https://pmc.ncbi.nlm.nih.gov/articles/4109189"]],
lung:[["Siegel et al., JAMA Oncol 2021","https://pmc.ncbi.nlm.nih.gov/articles/PMC7716251"]],
vertebrae_C:[["EU ADSEAT project final report","https://www.cordis.europa.eu/docs/results/233/233904/233904-final-report-1175749.pdf"]],
gluteus_maximus:[["Radiological Society of North America, 2005","https://archive.rsna.org/2005/4407560.html"],["Nisbet, BMJ 2006","https://pmc.ncbi.nlm.nih.gov/articles/PMC1403201"]],
pancreas:[["Crippa et al., Ann Surg 2008","https://pmc.ncbi.nlm.nih.gov/articles/PMC3806104"]],
vertebrae_L:[["Whitcome et al., Nature 2007","https://pubmed.ncbi.nlm.nih.gov/18075592/"]]
};

// ---- Female-specific anatomy that is NOT in the model yet. Shown at the top of the research pathway so the gap is visible.
const WHY_MISSING=[
{name:"Clitoris",k:'known',t:"The nerve fibers of the human clitoris were first actually counted in 2022: more than 10,000 in its main nerve. The number quoted for decades before, 8,000, traces back to a study of cows. Most of the organ lies inside the body, and a full modern account of its anatomy was not published until 2005. A 2024 study using micro-CT found that the nerve does not run as one cord but as many loose bundles, about 12 on each side at the root. In 2026 a team first traced those nerves in 3D into the glans, the hood and the mons; that work was a preprint, not yet peer reviewed, when we read it.",q:"How much of what is taught and drawn today has caught up?",src:[["Tun\u00e7kol et al., Scientific Reports 2024","https://doi.org/10.1038/s41598-024-72898-8"],["Lee et al., bioRxiv 2026 (preprint)","https://www.biorxiv.org/content/10.64898/2026.03.18.712572v1"],["Oregon Health & Science University, 2022","https://www.eurekalert.org/news-releases/969490"],["O'Connell et al., J Urol 2005 (summary)","https://embryo.asu.edu/pages/anatomy-clitoris-2005-helen-e-oconnell-kalavampara-v-sanjeevan-and-john-m-hutson"]]},
{name:"Nerves of the pelvis and genitals",k:'open',t:"The open 3D nerve atlases we could find are built from a male body. We removed one from this exhibit for that reason: it had been scaled to fit and did not match this body. When we built this exhibit we found no open 3D map of the nerves of the female pelvis made from a real body. A 2026 preprint has since scanned two donated pelvises and says its images are openly available; we have not yet checked the terms. Our plan for placing nerves honestly is in NERVE_MAP.md.",q:"Surgeons work in the pelvis every day. Which nerves are at risk in hysterectomy, in repair after birth and in cosmetic surgery, and how well are they mapped?",src:[["Mitsuhashi et al., Nucleic Acids Res 2009 (BodyParts3D)","https://pubmed.ncbi.nlm.nih.gov/18835852/"]]},
{name:"Pelvic floor muscles",k:'known',t:"In a national United States survey, about one in four adult female participants had symptoms of at least one pelvic floor disorder: leaking urine, leaking stool, or pelvic organs dropping out of place.",q:"These muscles carry every pregnancy and stretch at every birth. Why is checking them afterwards still not routine everywhere?",src:[["Nygaard et al., JAMA 2008","https://pubmed.ncbi.nlm.nih.gov/18799443/"]]},
{name:"Vagina",k:'open',t:"Not in the model yet. We found no openly licensed, reviewed 3D source built from this donor.",q:"How do its walls and their supports change through birth and through menopause, seen in 3D?",src:null},
{name:"Vulva",k:'open',t:"Not in the model yet. We found no openly licensed, reviewed 3D source built from this donor.",q:"How often does long-lasting pain here go unrecognised, and what would help it be recognised sooner?",src:null},
{name:"Breast tissue",k:'known',t:"Not in the open model yet. Dense glandular tissue looks white on a mammogram, the same as a tumor, so cancers can hide in it.",q:"Which extra imaging helps most for dense breasts, and who should be offered it?",src:null},
{name:"Ligaments of the uterus and ovaries",k:'open',t:"Not in the model yet. These bands hold the uterus and ovaries in place and carry their blood vessels.",q:"How do they stretch in pregnancy, and what does that have to do with pelvic organs dropping later in life?",src:null}
];
