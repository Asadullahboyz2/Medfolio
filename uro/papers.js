const mockPapers = [
 [
  {
   "s": "Following attachment of HIV to the CD4 cell, which viral protein is responsible for fusion with the cell membrane?",
   "o": [
    "p17",
    "gp41",
    "p7",
    "gp120",
    "p24"
   ],
   "ex": "gp120 binds CD4 during attachment. gp41 then mediates membrane fusion.",
   "lec": 47,
   "slide": 8,
   "subject": "Microbiology",
   "ans": 1,
   "id": "MF1-01"
  },
  {
   "lec": 18,
   "slide": 10,
   "s": "In which of the following segments of the nephron is sodium chloride actively reabsorbed in the absence of water reabsorption?",
   "o": [
    "Thick ascending limb",
    "Inner medullary collecting duct",
    "Thin descending limb",
    "Proximal straight tubule",
    "Thin ascending limb"
   ],
   "ex": "Active solute transport without water in the thick ascending limb helps build the medullary gradient and dilutes tubular fluid.",
   "subject": "Physiology",
   "ans": 0,
   "id": "MF1-02"
  },
  {
   "s": "Which of the following groups of drugs suppresses FSH and LH secretion without an initial rise in their plasma levels?",
   "o": [
    "GnRH receptor antagonists",
    "Aromatase inhibitors",
    "Oestrogen receptor modulators",
    "Long-acting GnRH agonists"
   ],
   "ex": "Competitive blockade of pituitary GnRH receptors suppresses gonadotrophin release without the initial flare seen with GnRH agonists.",
   "lec": 19,
   "slide": 12,
   "subject": "Pharmacology",
   "ans": 0,
   "id": "MF1-03"
  },
  {
   "lec": 27,
   "slide": 19,
   "subject": "Pathology",
   "s": "Which of the following histological features would distinguish an invasive serous carcinoma of the ovary from a borderline serous tumour?",
   "o": [
    "Papillary projections",
    "Destructive stromal invasion",
    "Bilateral ovarian involvement",
    "Epithelial stratification"
   ],
   "ex": "Invasive carcinoma infiltrates the stroma of the cyst wall. Papillae and epithelial stratification can also occur in a borderline tumour.",
   "ans": 1,
   "id": "MF1-04"
  },
  {
   "s": "The prolonged action of a lipid-soluble drug such as methadone can be explained by which of the following renal processes?",
   "o": [
    "Glomerular filtration",
    "Tubular reabsorption",
    "Renal metabolism",
    "Tubular secretion"
   ],
   "ex": "Lipid-soluble methadone can cross the tubular epithelium back into blood, reducing its urinary loss and prolonging its half-life.",
   "lec": 38,
   "slide": 7,
   "subject": "Pharmacology",
   "ans": 1,
   "id": "MF1-05"
  },
  {
   "lec": 29,
   "slide": 12,
   "s": "In the pulmonary capillaries, entry of bicarbonate into the red blood cells is associated with the outward movement of which ion?",
   "o": [
    "Potassium",
    "Sodium",
    "Calcium",
    "Chloride"
   ],
   "ex": "The AE1 exchanger reverses the tissue chloride shift in the lungs. Chloride leaves as bicarbonate enters for conversion to CO₂.",
   "subject": "Physiology",
   "ans": 3,
   "id": "MF1-06"
  },
  {
   "s": "Which of the following describes the reticulate body of Chlamydia trachomatis?",
   "o": [
    "Intracellular and dormant",
    "Extracellular and infectious",
    "Intracellular and replicating",
    "Extracellular and replicating"
   ],
   "ex": "Reticulate bodies multiply within host cells. Elementary bodies are the infectious form transmitted between cells.",
   "lec": 2,
   "slide": 32,
   "subject": "Microbiology",
   "ans": 2,
   "id": "MF1-07"
  },
  {
   "lec": 5,
   "slide": 30,
   "s": "Which of the following best explains the absence of ovulation in a woman during lactation?",
   "o": [
    "Increased frequency of LH pulses",
    "Reduced pulsatile GnRH release",
    "Sustained elevation of progesterone",
    "Increased ovarian estradiol secretion"
   ],
   "ex": "Frequent suckling and elevated prolactin suppress hypothalamic GnRH pulsatility, disrupting LH release and ovulation.",
   "subject": "Obstetrics & Gynaecology",
   "ans": 1,
   "id": "MF1-08"
  },
  {
   "lec": 30,
   "slide": 7,
   "subject": "Pathology",
   "s": "Which of the following genes is most commonly mutated in patients with autosomal dominant polycystic kidney disease?",
   "o": [
    "VHL",
    "PKD2",
    "PKD1",
    "TSC1"
   ],
   "ex": "PKD1 on chromosome 16 accounts for most cases. Mutations in PKD2 account for a smaller proportion.",
   "ans": 2,
   "id": "MF1-09",
   "replaced": true
  },
  {
   "s": "The internal spermatic fascia is derived from which of the following layers of the anterior abdominal wall?",
   "o": [
    "Transversalis fascia",
    "Membranous superficial fascia",
    "Internal oblique muscle",
    "External oblique aponeurosis"
   ],
   "ex": "The transversalis fascia forms the internal spermatic fascia. The external oblique aponeurosis gives rise to the external spermatic fascia.",
   "lec": 4,
   "slide": 23,
   "subject": "Anatomy",
   "ans": 0,
   "id": "MF1-10"
  },
  {
   "s": "Which of the following describes the arrangement of smooth muscle layers in the vas deferens from inside outwards?",
   "o": [
    "Circular, circular, longitudinal",
    "Circular, longitudinal, circular",
    "Longitudinal, circular, longitudinal",
    "Longitudinal, longitudinal, circular"
   ],
   "ex": "The thick circular layer lies between two longitudinal layers. Contraction of this muscular wall propels sperm during ejaculation.",
   "lec": 25,
   "slide": 17,
   "subject": "Histology",
   "ans": 2,
   "id": "MF1-11"
  },
  {
   "s": "The strawberry appearance of the cervix in a woman with trichomoniasis is due to:",
   "o": [
    "Small granulomas",
    "Superficial vesicles",
    "Dilated cervical glands",
    "Punctate haemorrhages"
   ],
   "ex": "Small haemorrhages on the cervical surface give the characteristic appearance called colpitis macularis.",
   "lec": 34,
   "slide": 8,
   "subject": "Microbiology",
   "ans": 3,
   "id": "MF1-12"
  },
  {
   "lec": 13,
   "slide": 10,
   "s": "Which placental hormone increases the release of free fatty acids from maternal fat stores?",
   "o": [
    "Human placental lactogen",
    "Relaxin",
    "Oxytocin",
    "Human chorionic gonadotropin"
   ],
   "ex": "Human placental lactogen promotes the release of free fatty acids from maternal fat stores, sparing glucose for the fetus.",
   "subject": "Physiology",
   "ans": 0,
   "id": "MF1-13"
  },
  {
   "lec": 5,
   "slide": 4,
   "s": "The period from complete dilatation of the cervix to delivery of the baby is known as the:",
   "o": [
    "Latent phase of the first stage",
    "Active phase of the first stage",
    "Second stage",
    "Third stage"
   ],
   "ex": "The second stage extends from complete cervical dilatation to delivery of the baby. The third stage ends with delivery of the placenta.",
   "subject": "Obstetrics & Gynaecology",
   "ans": 2,
   "id": "MF1-14"
  },
  {
   "s": "Which enzyme produced by Neisseria gonorrhoeae cleaves a protective antibody in genital secretions?",
   "o": [
    "PorB protein",
    "Lipooligosaccharide",
    "IgA protease",
    "Opa protein"
   ],
   "ex": "IgA protease cleaves mucosal IgA. Opa proteins mediate attachment to host cells.",
   "lec": 2,
   "slide": 14,
   "subject": "Microbiology",
   "ans": 2,
   "id": "MF1-15"
  },
  {
   "lec": 32,
   "slide": 9,
   "s": "The part of the decidua which separates the developing ovum from the rest of the uterine cavity is called:",
   "o": [
    "Decidua capsularis",
    "Chorion frondosum",
    "Decidua basalis",
    "Decidua parietalis"
   ],
   "ex": "The capsularis covers the conceptus on the cavity side. The basalis lies deep to the implantation site.",
   "subject": "Obstetrics & Gynaecology",
   "ans": 0,
   "id": "MF1-16"
  },
  {
   "lec": 45,
   "slide": 12,
   "subject": "Pathology",
   "s": "A patient developed oliguria following prolonged hypotension. What does the presence of renal tubular epithelial cell casts in his urine signify?",
   "o": [
    "Renal papillary necrosis",
    "Acute pyelonephritis",
    "Chronic obstructive uropathy",
    "Acute tubular injury"
   ],
   "ex": "Injured tubular epithelial cells detach and become incorporated into casts. Neutrophil casts would favour pyelonephritis.",
   "ans": 3,
   "id": "MF1-17"
  },
  {
   "s": "The efferent ductules connecting the rete testis to the epididymis develop from:",
   "o": [
    "Mesonephric ducts",
    "Cortical sex cords",
    "Paramesonephric ducts",
    "Mesonephric tubules"
   ],
   "ex": "The mesonephric tubules that join the rete testis persist as the efferent ductules.",
   "lec": 9,
   "slide": 11,
   "subject": "Embryology",
   "ans": 3,
   "id": "MF1-18"
  },
  {
   "lec": 32,
   "slide": 16,
   "s": "Which of the following provides positive evidence of pregnancy?",
   "o": [
    "Fetal cardiac activity on ultrasound",
    "Enlargement of the uterus",
    "A positive urine pregnancy test",
    "Amenorrhoea for two months"
   ],
   "ex": "Direct demonstration of the fetus or its cardiac activity establishes positive evidence. Pregnancy tests provide biochemical evidence and amenorrhoea is a symptom.",
   "subject": "Obstetrics & Gynaecology",
   "ans": 0,
   "id": "MF1-19"
  },
  {
   "s": "Compared to oxybutynin, trospium has fewer central antimuscarinic effects. Which of the following best explains this difference?",
   "o": [
    "It selectively blocks M₃ receptors",
    "It is a tertiary amine",
    "It is highly lipid soluble",
    "It is a quaternary amine"
   ],
   "ex": "The permanent charge on trospium limits its passage across the blood–brain barrier. Oxybutynin is a more lipid-soluble tertiary amine.",
   "lec": 20,
   "slide": 8,
   "subject": "Pharmacology",
   "ans": 3,
   "id": "MF1-20"
  },
  {
   "s": "Which of the following segments in the renal medulla is lined by simple squamous epithelium and is highly permeable to water?",
   "o": [
    "Proximal straight tubule",
    "Thin ascending limb",
    "Thick ascending limb",
    "Medullary collecting duct",
    "Thin descending limb"
   ],
   "ex": "Both thin limbs have squamous cells. High water permeability distinguishes the thin descending limb from the thin ascending limb.",
   "lec": 24,
   "slide": 19,
   "subject": "Histology",
   "ans": 4,
   "id": "MF1-21"
  },
  {
   "s": "A woman has a single uterus with a normal external fundal contour and a septum dividing its cavity. Failure of which of the following processes accounts for this anomaly?",
   "o": [
    "Growth of one paramesonephric duct",
    "Canalization of the vaginal plate",
    "Fusion of the paramesonephric ducts",
    "Resorption of the median septum"
   ],
   "ex": "The ducts fused to form one uterine body. Persistence of the partition between them produces a septate uterus.",
   "lec": 11,
   "slide": 11,
   "subject": "Embryology",
   "ans": 3,
   "id": "MF1-22"
  },
  {
   "lec": 6,
   "slide": 47,
   "subject": "Pathology",
   "s": "A woman with chronic anovulation presented with abnormal uterine bleeding. Her endometrial biopsy showed crowded glands with no cytological atypia. Which of the following is the most likely diagnosis?",
   "o": [
    "Endometrial atrophy",
    "Endometrial hyperplasia with atypia",
    "Chronic endometritis",
    "Endometrial hyperplasia without atypia"
   ],
   "ex": "Prolonged oestrogen stimulation in anovulatory cycles can cause glandular crowding. The absence of cytological atypia places this in the non-atypical category.",
   "ans": 3,
   "id": "MF1-23"
  },
  {
   "s": "Which of the following structures lies in the deep perineal pouch in the male?",
   "o": [
    "Bulbourethral gland",
    "Bulb of the penis",
    "Ischiocavernosus muscle",
    "Bulbar urethra"
   ],
   "ex": "The bulbourethral glands lie beside the membranous urethra in the deep pouch. Their ducts open into the spongy urethra.",
   "lec": 4,
   "slide": 28,
   "subject": "Anatomy",
   "ans": 0,
   "id": "MF1-24"
  },
  {
   "lec": 14,
   "slide": 7,
   "s": "A man has selective damage to Sertoli cells. Which pituitary hormone would increase as a result of the fall in inhibin B?",
   "o": [
    "ACTH",
    "Prolactin",
    "FSH",
    "LH"
   ],
   "ex": "Inhibin B from Sertoli cells exerts selective negative feedback on FSH secretion.",
   "subject": "Physiology",
   "ans": 2,
   "id": "MF1-25"
  },
  {
   "lec": 6,
   "slide": 13,
   "subject": "Pathology",
   "s": "A cervical biopsy showed immature atypical cells involving the full thickness of the squamous epithelium with no surface maturation. The basement membrane was intact. Which of the following best describes this lesion?",
   "o": [
    "Squamous metaplasia",
    "Invasive squamous cell carcinoma",
    "CIN 2",
    "CIN 1",
    "CIN 3"
   ],
   "ex": "Full-thickness atypia without surface maturation is characteristic of CIN 3. Invasion would require extension through the basement membrane.",
   "ans": 4,
   "id": "MF1-26"
  },
  {
   "s": "Which protein forms the virus-like particles in the human papillomavirus vaccine?",
   "o": [
    "E6 oncoprotein",
    "E7 oncoprotein",
    "E2 regulatory protein",
    "L1 capsid protein"
   ],
   "ex": "The L1 capsid protein assembles into non-infectious virus-like particles that induce an antibody response.",
   "lec": 47,
   "slide": 4,
   "subject": "Microbiology",
   "ans": 3,
   "id": "MF1-27"
  },
  {
   "s": "Which of the following cell types supports the glomerular capillaries and removes trapped material by phagocytosis?",
   "o": [
    "Podocytes",
    "Mesangial cells",
    "Parietal epithelial cells",
    "Juxtaglomerular cells"
   ],
   "ex": "Intraglomerular mesangial cells support the capillary tuft and clear debris from the filtration apparatus.",
   "lec": 24,
   "slide": 13,
   "subject": "Histology",
   "ans": 1,
   "id": "MF1-28"
  },
  {
   "lec": 28,
   "slide": 45,
   "subject": "Pathology",
   "s": "A woman presented with persistent itching and scaling of one nipple. Malignant glandular cells were seen in the epidermis. Which of the following conditions is she likely to have?",
   "o": [
    "Paget disease",
    "Mammary duct ectasia",
    "Granulomatous mastitis",
    "Intraductal papilloma"
   ],
   "ex": "In Paget disease, malignant cells spread from the underlying ducts into the nipple epidermis, producing an eczema-like lesion.",
   "ans": 0,
   "id": "MF1-29"
  },
  {
   "lec": 26,
   "slide": 15,
   "s": "A patient with multiple myeloma was found to have marked proteinuria. The urine dipstick showed only traces of protein. Which of the following best explains this finding?",
   "o": [
    "Excretion of excess glucose",
    "Increased albumin filtration",
    "Excretion of free light chains",
    "Reduced creatinine excretion"
   ],
   "ex": "Routine strips are most sensitive to albumin. Excess free light chains can increase total urine protein while escaping detection by the strip.",
   "subject": "Biochemistry",
   "ans": 2,
   "id": "MF1-30"
  },
  {
   "lec": 18,
   "slide": 16,
   "s": "Where are the osmoreceptors concerned with the regulation of antidiuretic hormone secretion located?",
   "o": [
    "Posterior pituitary",
    "Carotid sinus",
    "Anterior hypothalamus",
    "Right atrium"
   ],
   "ex": "Hypothalamic osmoreceptors respond to small changes in plasma osmolality. The posterior pituitary releases ADH.",
   "subject": "Physiology",
   "ans": 2,
   "id": "MF1-31"
  },
  {
   "s": "A woman with an enlarged ovary presented with pain on the medial side of her thigh. Which of the following nerves is most likely compressed?",
   "o": [
    "Iliohypogastric nerve",
    "Obturator nerve",
    "Pudendal nerve",
    "Sciatic nerve",
    "Femoral nerve"
   ],
   "ex": "The obturator nerve crosses the floor of the ovarian fossa. Its cutaneous branch supplies the medial thigh.",
   "lec": 4,
   "slide": 19,
   "subject": "Anatomy",
   "ans": 1,
   "id": "MF1-32"
  },
  {
   "lec": 31,
   "slide": 15,
   "subject": "Pathology",
   "s": "Which of the following best describes the urothelium lining a benign papilloma of the urinary bladder?",
   "o": [
    "Loss of maturation with nuclear atypia",
    "Normal thickness with no cytological atypia",
    "Disorganized layers with areas of necrosis",
    "Increased thickness with frequent mitoses"
   ],
   "ex": "The papillary projections of a benign papilloma are covered by urothelium of normal thickness without atypia.",
   "ans": 1,
   "id": "MF1-33",
   "replaced": true
  },
  {
   "lec": 5,
   "slide": 18,
   "s": "Interruption of the hypothalamo-hypophyseal portal circulation will increase the secretion of which of the following hormones?",
   "o": [
    "TSH",
    "Growth hormone",
    "ACTH",
    "Prolactin",
    "LH"
   ],
   "ex": "Hypothalamic dopamine normally activates D₂ receptors on lactotrophs and inhibits prolactin release.",
   "subject": "Physiology",
   "ans": 3,
   "id": "MF1-34"
  },
  {
   "s": "Which stage of Schistosoma haematobium is responsible for granuloma formation in the wall of the urinary bladder?",
   "o": [
    "Egg",
    "Cercaria",
    "Miracidium",
    "Adult worm"
   ],
   "ex": "Eggs trapped in the bladder wall induce granulomas and subsequent fibrosis. Cercariae are the stage that penetrates human skin.",
   "lec": 34,
   "slide": 17,
   "subject": "Microbiology",
   "ans": 0,
   "id": "MF1-35"
  },
  {
   "lec": 26,
   "slide": 12,
   "s": "In a healthy individual the plasma and urine concentrations of inulin were 1 mg/dl and 60 mg/dl respectively. If the urine flow rate was 2 ml/minute, what was his glomerular filtration rate?",
   "o": [
    "90 mL/min",
    "30 mL/min",
    "60 mL/min",
    "120 mL/min"
   ],
   "ex": "Clearance equals urine concentration multiplied by urine flow and divided by plasma concentration. Here 60 × 2 ÷ 1 gives 120 mL/min.",
   "subject": "Biochemistry",
   "ans": 3,
   "id": "MF1-36"
  },
  {
   "s": "After menstruation, the surface epithelium of the endometrium regenerates from glands in which of the following layers?",
   "o": [
    "Myometrium",
    "Stratum basalis",
    "Perimetrium",
    "Stratum functionalis"
   ],
   "ex": "The stratum basalis retains the deeper portions of the uterine glands when the functional layer is shed.",
   "lec": 21,
   "slide": 21,
   "subject": "Histology",
   "ans": 1,
   "id": "MF1-37"
  },
  {
   "s": "In a woman who continues to ovulate while taking a traditional low-dose progestogen-only pill, which of the following prevents sperm penetration?",
   "o": [
    "Increased endometrial proliferation",
    "Increased tubal ciliary activity",
    "Reduced vaginal acidity",
    "Increased viscosity of cervical mucus"
   ],
   "ex": "Thick cervical mucus restricts sperm penetration even in cycles in which ovulation occurs.",
   "lec": 46,
   "slide": 24,
   "subject": "Pharmacology",
   "ans": 3,
   "id": "MF1-38"
  },
  {
   "lec": 26,
   "slide": 4,
   "s": "In the early proximal convoluted tubule, which of the following is responsible for the transport of glucose across the basolateral membrane?",
   "o": [
    "GLUT4",
    "GLUT2",
    "SGLT1",
    "SGLT2"
   ],
   "ex": "GLUT2 allows glucose to leave across the basolateral membrane. SGLT2 brings filtered glucose into the cell at the luminal surface.",
   "subject": "Biochemistry",
   "ans": 1,
   "id": "MF1-39"
  },
  {
   "s": "The rate of tubular secretion of a drug remains constant despite a further increase in its plasma concentration. What is the most likely cause?",
   "o": [
    "Reduced plasma protein binding",
    "Increased renal plasma flow",
    "Increased glomerular filtration",
    "Saturation of tubular carriers"
   ],
   "ex": "Active secretion has a transport maximum. Once all available carriers are occupied, secretion cannot increase further.",
   "lec": 38,
   "slide": 10,
   "subject": "Pharmacology",
   "ans": 3,
   "id": "MF1-40"
  },
  {
   "lec": 37,
   "slide": 24,
   "s": "A newborn presented with vomiting, hyponatremia and hyperkalemia. Serum 17-hydroxyprogesterone was markedly elevated. Which of the following enzymes is most likely deficient?",
   "o": [
    "5α-reductase",
    "21-hydroxylase",
    "17α-hydroxylase",
    "11β-hydroxylase"
   ],
   "ex": "A severe 21-hydroxylase block reduces cortisol and aldosterone synthesis. Its substrate 17-hydroxyprogesterone accumulates and salt is lost.",
   "subject": "Biochemistry",
   "ans": 1,
   "id": "MF1-41"
  },
  {
   "s": "Following a blow to the lower abdomen, a cystogram showed contrast outlining loops of small intestine. Which of the following parts of the urinary bladder has most likely ruptured?",
   "o": [
    "Dome",
    "Inferolateral wall",
    "Trigone",
    "Neck"
   ],
   "ex": "A tear of the peritoneum-covered dome allows contrast to enter the peritoneal cavity and outline bowel loops.",
   "lec": 4,
   "slide": 33,
   "subject": "Anatomy",
   "ans": 0,
   "id": "MF1-42"
  },
  {
   "lec": 37,
   "slide": 10,
   "s": "Serum testosterone and sex hormone binding globulin in a woman with hirsutism were 2.4 nmol/L and 24 nmol/L respectively. What is her free androgen index?",
   "o": [
    "10",
    "0.1",
    "1",
    "24"
   ],
   "ex": "The free androgen index is total testosterone divided by SHBG, multiplied by 100. With both in nmol/L, 2.4 ÷ 24 × 100 = 10.",
   "subject": "Obstetrics & Gynaecology",
   "ans": 0,
   "id": "MF1-43"
  },
  {
   "lec": 35,
   "slide": 56,
   "subject": "Pathology",
   "s": "Which of the following vascular changes is seen in the kidneys of patients with benign nephrosclerosis?",
   "o": [
    "Aneurysmal dilatation of arterioles",
    "Thinning of the arterial media",
    "Disruption of the renal vein wall",
    "Fibrointimal thickening of arteries"
   ],
   "ex": "Fibrointimal thickening and elastosis narrow the arterial lumen and reduce renal blood flow.",
   "ans": 3,
   "id": "MF1-44",
   "replaced": true
  },
  {
   "lec": 14,
   "slide": 4,
   "s": "What is the protein responsible for transport of cholesterol to the inner mitochondrial membrane in Leydig cells?",
   "o": [
    "Aromatase",
    "Androgen-binding protein",
    "StAR",
    "5α-reductase"
   ],
   "ex": "StAR delivers cholesterol for conversion to pregnenolone. Loss of this transport step limits steroid synthesis.",
   "subject": "Biochemistry",
   "ans": 2,
   "id": "MF1-45"
  },
  {
   "s": "Which of the following drugs reduces residual urine volume in postoperative bladder atony by stimulating muscarinic receptors on the detrusor muscle?",
   "o": [
    "Bethanechol",
    "Tolterodine",
    "Tamsulosin",
    "Imipramine",
    "Mirabegron"
   ],
   "ex": "Bethanechol is a muscarinic agonist. It promotes detrusor contraction and bladder emptying in non-obstructive retention.",
   "lec": 20,
   "slide": 16,
   "subject": "Pharmacology",
   "ans": 0,
   "id": "MF1-46"
  },
  {
   "lec": 15,
   "slide": 11,
   "s": "In a patient with metabolic acidosis, the plasma bicarbonate level was 16 mmol/L. Which of the following PaCO₂ values would indicate appropriate respiratory compensation?",
   "o": [
    "48 mmHg",
    "40 mmHg",
    "32 mmHg",
    "18 mmHg",
    "24 mmHg"
   ],
   "ex": "Winter’s formula gives 1.5 × 16 + 8 = 32 mmHg, with an expected range of 30 to 34 mmHg.",
   "subject": "Biochemistry",
   "ans": 2,
   "id": "MF1-47"
  },
  {
   "s": "A man presented with tender unilateral inguinal lymphadenopathy several weeks after a painless genital papule had disappeared. Which of the following is the most likely diagnosis?",
   "o": [
    "Genital herpes",
    "Chancroid",
    "Condyloma acuminatum",
    "Lymphogranuloma venereum",
    "Primary syphilis"
   ],
   "ex": "Lymphogranuloma venereum can start with a transient painless lesion followed by tender, often unilateral inguinal nodes.",
   "lec": 2,
   "slide": 37,
   "subject": "Microbiology",
   "ans": 3,
   "id": "MF1-48"
  },
  {
   "lec": 27,
   "slide": 6,
   "subject": "Pathology",
   "s": "In a corpus luteum cyst of the ovary, which of the following histological features would you expect to see?",
   "o": [
    "Luteinization of granulosa and theca cells",
    "A single layer of ciliated columnar cells",
    "Endometrial glands surrounded by stroma",
    "Stratified squamous cells containing keratin"
   ],
   "ex": "Both granulosa and theca cells show extensive luteinization in the wall of a corpus luteum cyst.",
   "ans": 0,
   "id": "MF1-49",
   "replaced": true
  },
  {
   "lec": 27,
   "slide": 47,
   "subject": "Pathology",
   "s": "A curettage specimen showed fetal tissue, small fibrotic villi and large hydropic villi with focal trophoblastic proliferation. Which of the following conditions is most likely?",
   "o": [
    "Gestational choriocarcinoma",
    "Partial hydatidiform mole",
    "Complete hydatidiform mole",
    "Acute chorioamnionitis"
   ],
   "ex": "A partial mole can contain fetal tissue and two populations of villi. A complete mole typically has diffuse villous oedema without fetal tissue.",
   "ans": 1,
   "id": "MF1-50"
  },
  {
   "s": "Which of the following findings on urine dipstick examination indicates the presence of pus cells?",
   "o": [
    "Positive nitrite",
    "Positive leucocyte esterase",
    "Positive blood",
    "Positive protein"
   ],
   "ex": "Leucocyte esterase comes from white cells. A positive nitrite test reflects bacterial nitrate reduction.",
   "lec": 8,
   "slide": 39,
   "subject": "Microbiology",
   "ans": 1,
   "id": "MF1-51"
  },
  {
   "lec": 35,
   "slide": 38,
   "subject": "Pathology",
   "s": "A boy presented with persistent haematuria and sensorineural hearing loss. His maternal uncle had renal failure at a young age. Which of the following proteins is likely to be defective?",
   "o": [
    "Polycystin-1",
    "Type IV collagen",
    "Type I collagen",
    "Fibrocystin"
   ],
   "ex": "The combination of hereditary haematuria and sensorineural hearing loss suggests Alport syndrome, which affects basement membrane type IV collagen.",
   "ans": 1,
   "id": "MF1-52"
  },
  {
   "lec": 18,
   "slide": 24,
   "s": "A patient can concentrate his urine to a maximum of 900 mOsm/L. What is the obligatory urine volume per day if he has to excrete 720 mOsm of solutes daily?",
   "o": [
    "600 mL",
    "900 mL",
    "800 mL",
    "1,250 mL"
   ],
   "ex": "Obligatory urine volume is the daily solute load divided by maximal urine osmolality expressed per litre. Here 720 ÷ 900 = 0.8 L.",
   "subject": "Physiology",
   "ans": 2,
   "id": "MF1-53"
  },
  {
   "lec": 29,
   "slide": 16,
   "s": "At a urine pH of 4.5, most of the phosphate is excreted in which of the following forms?",
   "o": [
    "PO₄³⁻",
    "H₂PO₄⁻",
    "H₃PO₄",
    "HPO₄²⁻"
   ],
   "ex": "At a pH well below the phosphate pair’s pKa of 6.8, HPO₄²⁻ binds a proton to form H₂PO₄⁻.",
   "subject": "Biochemistry",
   "ans": 1,
   "id": "MF1-54"
  },
  {
   "s": "A child has hydronephrosis due to an accessory artery crossing the pelviureteric junction. Which of the following explains the presence of this artery?",
   "o": [
    "Failure of the kidney to rotate",
    "Early division of the ureteric bud",
    "Persistence of a fetal renal artery",
    "Fusion of the lower renal poles"
   ],
   "ex": "The ascending kidney receives a succession of arteries. A persistent lower artery can cross and compress the pelviureteric junction.",
   "lec": 3,
   "slide": 27,
   "subject": "Embryology",
   "ans": 2,
   "id": "MF1-55"
  },
  {
   "lec": 30,
   "slide": 35,
   "subject": "Pathology",
   "s": "You receive a nephrectomy specimen showing a well-circumscribed tumour with a bright yellow cut surface, haemorrhage and necrosis. Which of the following tumours is most likely?",
   "o": [
    "Urothelial carcinoma",
    "Papillary renal cell carcinoma",
    "Renal oncocytoma",
    "Clear cell renal cell carcinoma"
   ],
   "ex": "The yellow-white cut surface with haemorrhage and necrosis is characteristic of clear cell renal cell carcinoma.",
   "ans": 3,
   "id": "MF1-56"
  },
  {
   "s": "A newborn passes urine through the umbilicus during micturition. Which of the following anomalies is most likely present?",
   "o": [
    "Urachal fistula",
    "Urachal sinus",
    "Meckel diverticulum",
    "Urachal cyst"
   ],
   "ex": "Patency of the entire urachus leaves a continuous channel from the bladder to the umbilicus. A sinus is open only at the umbilical end.",
   "lec": 3,
   "slide": 37,
   "subject": "Embryology",
   "ans": 0,
   "id": "MF1-57"
  },
  {
   "lec": 15,
   "slide": 4,
   "s": "Serum sodium, chloride and bicarbonate levels in a patient were 140, 104 and 12 mmol/L respectively. What is the anion gap excluding potassium?",
   "o": [
    "24 mmol/L",
    "12 mmol/L",
    "36 mmol/L",
    "16 mmol/L"
   ],
   "ex": "Subtract chloride and bicarbonate from sodium. The gap is 140 − (104 + 12) = 24 mmol/L.",
   "subject": "Biochemistry",
   "ans": 0,
   "id": "MF1-58"
  },
  {
   "s": "In a woman receiving clomiphene for anovulatory infertility, blockade of which of the following receptors increases gonadotrophin secretion?",
   "o": [
    "Pituitary dopamine D₂ receptor",
    "Pituitary GnRH receptor",
    "Hypothalamic oestrogen receptor",
    "Ovarian FSH receptor"
   ],
   "ex": "Clomiphene reduces oestrogen feedback at the hypothalamus. GnRH release increases, followed by a rise in FSH and LH.",
   "lec": 19,
   "slide": 4,
   "subject": "Pharmacology",
   "ans": 2,
   "id": "MF1-59"
  },
  {
   "lec": 31,
   "slide": 39,
   "subject": "Pathology",
   "s": "In which part of the prostate does adenocarcinoma most commonly arise?",
   "o": [
    "Central zone",
    "Anterior fibromuscular stroma",
    "Transition zone",
    "Peripheral zone"
   ],
   "ex": "Most prostatic carcinomas arise in the peripheral zone and can grow without causing early urethral obstruction.",
   "ans": 3,
   "id": "MF1-60"
  },
  {
   "s": "A patient with Staphylococcus aureus bacteraemia develops multiple small renal abscesses. How did the organism most likely reach the kidneys?",
   "o": [
    "Ascending ureteric spread",
    "Retrograde lymphatic spread",
    "Haematogenous spread",
    "Direct spread from the bowel"
   ],
   "ex": "S. aureus in the bloodstream can seed the kidneys. This is a descending urinary infection.",
   "lec": 8,
   "slide": 31,
   "subject": "Microbiology",
   "ans": 2,
   "id": "MF1-61"
  },
  {
   "lec": 26,
   "slide": 7,
   "s": "In a patient with chronic renal failure, serum calcitriol is low despite a normal level of 25-hydroxyvitamin D. This can be explained by decreased activity of which of the following enzymes?",
   "o": [
    "11β-hydroxylase",
    "21-hydroxylase",
    "1α-hydroxylase",
    "25-hydroxylase"
   ],
   "ex": "Renal 1α-hydroxylase converts 25-hydroxyvitamin D into calcitriol in the proximal tubule.",
   "subject": "Biochemistry",
   "ans": 2,
   "id": "MF1-62"
  },
  {
   "s": "The decrease in urine output during prolonged infusion of high doses of oxytocin resembles the renal action of which of the following hormones?",
   "o": [
    "Atrial natriuretic peptide",
    "Vasopressin",
    "Calcitonin",
    "Parathyroid hormone"
   ],
   "ex": "High concentrations of oxytocin can produce an antidiuretic effect similar to that of vasopressin, increasing water retention.",
   "lec": 33,
   "slide": 5,
   "subject": "Pharmacology",
   "ans": 1,
   "id": "MF1-63"
  },
  {
   "s": "Which of the following structures enables uropathogenic E. coli to ascend the ureter against the flow of urine?",
   "o": [
    "Capsule",
    "Flagella",
    "Outer membrane",
    "P fimbriae"
   ],
   "ex": "Flagella provide motility. P fimbriae help the organism adhere to the urothelium.",
   "lec": 8,
   "slide": 20,
   "subject": "Microbiology",
   "ans": 1,
   "id": "MF1-64"
  },
  {
   "lec": 14,
   "slide": 9,
   "s": "The conversion of androgens of the theca interna into estrogens in granulosa cells is mediated by:",
   "o": [
    "5α-reductase",
    "21-hydroxylase",
    "Aromatase",
    "Cholesterol desmolase"
   ],
   "ex": "FSH promotes granulosa cell aromatase activity. Theca cells supply the androgen substrate in response to LH.",
   "subject": "Biochemistry",
   "ans": 2,
   "id": "MF1-65"
  }
 ],
 [
  {
   "lec": 30,
   "slide": 50,
   "subject": "Pathology",
   "s": "A 3-year-old child was found to have a renal mass. Histology showed primitive tubules, spindle cell stroma and sheets of blastemal cells. Which of the following tumours is he likely to have?",
   "o": [
    "Neuroblastoma",
    "Renal oncocytoma",
    "Clear cell renal cell carcinoma",
    "Wilms tumour",
    "Papillary renal cell carcinoma"
   ],
   "ex": "Wilms tumour classically shows a triphasic pattern of epithelial, stromal and blastemal components resembling the developing kidney.",
   "ans": 3,
   "id": "MF2-01"
  },
  {
   "lec": 37,
   "slide": 15,
   "s": "In an adult female, which of the following is the main source of anti-Müllerian hormone used in the assessment of ovarian reserve?",
   "o": [
    "Granulosa cells of small growing follicles",
    "Theca cells of dominant follicles",
    "Stromal cells of the ovarian cortex",
    "Luteal cells of the corpus luteum"
   ],
   "ex": "Granulosa cells of preantral and small antral follicles produce AMH. Production falls as the dominant follicle matures.",
   "subject": "Obstetrics & Gynaecology",
   "ans": 0,
   "id": "MF2-02"
  },
  {
   "s": "Serotyping of Chlamydia trachomatis is based on differences in:",
   "o": [
    "Flagellar protein",
    "Pilus protein",
    "Capsular polysaccharide",
    "Major outer membrane protein"
   ],
   "ex": "Serotyping is based on the major outer membrane protein. Serovars D–K cause typical oculogenital disease and L1–L3 cause lymphogranuloma venereum.",
   "lec": 2,
   "slide": 29,
   "subject": "Microbiology",
   "ans": 3,
   "id": "MF2-03"
  },
  {
   "lec": 17,
   "slide": 8,
   "s": "The serum creatinine level is still rising following a sudden fall in glomerular filtration rate. Which of the following best describes the creatinine-based eGFR at this stage?",
   "o": [
    "It overestimates GFR",
    "It falls to zero immediately",
    "It underestimates GFR",
    "It equals the current GFR"
   ],
   "ex": "Creatinine takes time to accumulate after an abrupt fall in filtration. The steady-state estimate therefore remains too high during the initial rise.",
   "subject": "Biochemistry",
   "ans": 0,
   "id": "MF2-04"
  },
  {
   "lec": 27,
   "slide": 8,
   "subject": "Pathology",
   "s": "An ovarian cyst contained thick brown fluid. Its fibrotic wall showed endometrial stroma. Which of the following cells would you expect to see in large numbers in the wall?",
   "o": [
    "Ciliated columnar cells",
    "Haemosiderin-laden macrophages",
    "Keratinising squamous epithelial cells",
    "Luteinised granulosa cells"
   ],
   "ex": "Repeated bleeding into an endometriotic cyst leaves iron pigment that is taken up by macrophages, forming haemosiderophages.",
   "ans": 1,
   "id": "MF2-05"
  },
  {
   "s": "A girl has two right renal pelves and two right ureters with separate openings. Which of the following explains this anomaly?",
   "o": [
    "Formation of two ureteric buds on the right",
    "Failure of the right kidney to ascend",
    "Persistence of the right mesonephric tubules",
    "Early branching of one right ureteric bud"
   ],
   "ex": "Two separate buds produce complete duplication with two orifices. Early branching of a single bud usually leaves one common opening.",
   "lec": 11,
   "slide": 4,
   "subject": "Embryology",
   "ans": 0,
   "id": "MF2-06"
  },
  {
   "lec": 18,
   "slide": 21,
   "s": "What changes in plasma and urine osmolality would you expect in a patient with inappropriate secretion of ADH?",
   "o": [
    "High plasma osmolality and concentrated urine",
    "Low plasma osmolality and maximally dilute urine",
    "High plasma osmolality and dilute urine",
    "Low plasma osmolality and concentrated urine"
   ],
   "ex": "Excess ADH promotes water retention and lowers plasma osmolality. The urine remains inappropriately concentrated.",
   "subject": "Physiology",
   "ans": 3,
   "id": "MF2-07"
  },
  {
   "s": "A patient has dysuria, weight loss and night sweats. Urine repeatedly contains numerous leucocytes despite negative routine bacterial cultures. Which organism is most likely responsible?",
   "o": [
    "Proteus mirabilis",
    "Mycobacterium tuberculosis",
    "Enterococcus faecalis",
    "Klebsiella pneumoniae"
   ],
   "ex": "Persistent sterile pyuria accompanied by weight loss and night sweats suggests genitourinary tuberculosis.",
   "lec": 8,
   "slide": 44,
   "subject": "Microbiology",
   "ans": 1,
   "id": "MF2-08"
  },
  {
   "s": "Which of the following drugs inhibits pituitary gonadotrophin secretion and has weak androgenic activity?",
   "o": [
    "Goserelin",
    "Letrozole",
    "Danazol",
    "Clomiphene",
    "Cabergoline"
   ],
   "ex": "Danazol is a synthetic steroid with weak androgenic activity. Suppression of gonadotrophins reduces ovarian oestrogen production.",
   "lec": 19,
   "slide": 24,
   "subject": "Pharmacology",
   "ans": 2,
   "id": "MF2-09"
  },
  {
   "lec": 13,
   "slide": 8,
   "s": "During the fifth week of pregnancy, the corpus luteum is maintained by:",
   "o": [
    "Oxytocin",
    "Human chorionic gonadotropin",
    "Follicle-stimulating hormone",
    "Prolactin",
    "Human placental lactogen"
   ],
   "ex": "Syncytiotrophoblast secretes hCG, which maintains luteal progesterone production early in pregnancy.",
   "subject": "Obstetrics & Gynaecology",
   "ans": 1,
   "id": "MF2-10"
  },
  {
   "lec": 18,
   "slide": 14,
   "s": "During antidiuresis, ADH stimulates UT-A1 and UT-A3. Which substance accumulates in the renal medulla as a result?",
   "o": [
    "Urea",
    "Glucose",
    "Potassium",
    "Creatinine"
   ],
   "ex": "ADH stimulates urea transport into the medullary interstitium. This helps the kidney conserve water.",
   "subject": "Physiology",
   "ans": 0,
   "id": "MF2-11"
  },
  {
   "lec": 27,
   "slide": 41,
   "subject": "Pathology",
   "s": "Following a preterm delivery, numerous neutrophils were seen in the fetal membranes. Which of the following is the most common route of infection in this condition?",
   "o": [
    "Lymphatic spread from pelvic nodes",
    "Direct spread from the maternal bowel",
    "Ascending spread from the cervix",
    "Transplacental spread from maternal blood"
   ],
   "ex": "Neutrophils in the membranes indicate acute chorioamnionitis, usually caused by an ascending bacterial infection.",
   "ans": 2,
   "id": "MF2-12"
  },
  {
   "lec": 5,
   "slide": 26,
   "s": "Which cells contract in response to oxytocin during milk ejection?",
   "o": [
    "Alveolar secretory cells",
    "Myoepithelial cells",
    "Anterior pituitary lactotrophs",
    "Ductal epithelial cells"
   ],
   "ex": "Oxytocin contracts the myoepithelial cells around the alveoli. This raises pressure and propels milk into the ducts.",
   "subject": "Physiology",
   "ans": 1,
   "id": "MF2-13"
  },
  {
   "lec": 30,
   "slide": 32,
   "subject": "Pathology",
   "s": "Apart from its size, which of the following findings in a nephrectomy specimen would affect the T stage of a renal cell carcinoma?",
   "o": [
    "Cystic degeneration of the tumor",
    "Prominent nucleoli in tumor cells",
    "Invasion of perinephric fat",
    "Hemorrhage within the tumor"
   ],
   "ex": "Extension into perinephric fat affects local tumor stage. Nuclear features are used in grading.",
   "ans": 2,
   "id": "MF2-14",
   "replaced": true
  },
  {
   "s": "In a woman with relapsing cystitis due to the same strain of E. coli, where is the organism most likely to persist despite urinary flushing?",
   "o": [
    "Within renal interstitial fibroblasts",
    "Within glomerular podocytes",
    "Within urothelial cells",
    "Within juxtaglomerular cells"
   ],
   "ex": "Intracellular populations in the urothelium can act as reservoirs for relapsing urinary infections.",
   "lec": 8,
   "slide": 28,
   "subject": "Microbiology",
   "ans": 2,
   "id": "MF2-15"
  },
  {
   "s": "After passing close to the ischial spine, the pudendal nerve enters the perineum through which of the following openings?",
   "o": [
    "Greater sciatic foramen",
    "Obturator canal",
    "Lesser sciatic foramen",
    "Deep inguinal ring"
   ],
   "ex": "The nerve exits the pelvis through the greater sciatic foramen, crosses the sacrospinous ligament and enters the perineum through the lesser sciatic foramen.",
   "lec": 4,
   "slide": 4,
   "subject": "Anatomy",
   "ans": 2,
   "id": "MF2-16"
  },
  {
   "lec": 29,
   "slide": 14,
   "s": "Which enzyme on the brush border of proximal tubular cells facilitates conversion of carbonic acid to carbon dioxide and water?",
   "o": [
    "Na⁺/K⁺-ATPase",
    "Carbonic anhydrase II",
    "Carbonic anhydrase IV",
    "Glutaminase"
   ],
   "ex": "Carbonic anhydrase IV acts on the luminal surface. Carbonic anhydrase II catalyses the reverse reaction inside the cell.",
   "subject": "Biochemistry",
   "ans": 2,
   "id": "MF2-17"
  },
  {
   "lec": 6,
   "slide": 41,
   "subject": "Pathology",
   "s": "The histological diagnosis of chronic endometritis requires the presence of which of the following cells in the endometrial stroma?",
   "o": [
    "Neutrophil",
    "Mast cell",
    "Plasma cell",
    "Eosinophil",
    "Macrophage"
   ],
   "ex": "Stromal plasma cells are required for the diagnosis of chronic endometritis. Neutrophils infiltrating the glandular epithelium suggest acute inflammation.",
   "ans": 2,
   "id": "MF2-18"
  },
  {
   "s": "Which of the following drugs used for stress urinary incontinence selectively inhibits serotonin and noradrenaline reuptake?",
   "o": [
    "Duloxetine",
    "Mirabegron",
    "Tamsulosin",
    "Oxybutynin",
    "Bethanechol"
   ],
   "ex": "Duloxetine is a serotonin and noradrenaline reuptake inhibitor. The lecture lists its use in stress urinary incontinence.",
   "lec": 20,
   "slide": 14,
   "subject": "Pharmacology",
   "ans": 0,
   "id": "MF2-19"
  },
  {
   "lec": 28,
   "slide": 41,
   "subject": "Pathology",
   "s": "Ductal carcinoma in situ of the breast is most frequently detected on mammography by the presence of:",
   "o": [
    "A fat-containing mass",
    "Skin thickening",
    "Microcalcifications",
    "Enlarged axillary lymph nodes"
   ],
   "ex": "Calcifications within the affected ducts often allow detection of ductal carcinoma in situ before a mass is palpable.",
   "ans": 2,
   "id": "MF2-20",
   "replaced": true
  },
  {
   "s": "Which of the following structures in the kidney develops from the ureteric bud?",
   "o": [
    "Proximal convoluted tubule",
    "Distal convoluted tubule",
    "Bowman’s capsule",
    "Collecting tubule",
    "Loop of Henle"
   ],
   "ex": "The collecting tubule develops from the ureteric bud. The nephron that joins it develops from the primitive renal tubule.",
   "lec": 3,
   "slide": 17,
   "subject": "Embryology",
   "ans": 3,
   "id": "MF2-21"
  },
  {
   "lec": 31,
   "slide": 32,
   "subject": "Pathology",
   "s": "A young man presented with a painless testicular swelling. Histology showed nests of uniform tumour cells separated by fibrous septa containing lymphocytes. Which of the following germ cell tumours is most likely?",
   "o": [
    "Choriocarcinoma",
    "Yolk sac tumour",
    "Embryonal carcinoma",
    "Seminoma"
   ],
   "ex": "Seminoma characteristically forms nests of tumour cells separated by fibrous septa containing inflammatory cells, particularly lymphocytes.",
   "ans": 3,
   "id": "MF2-22"
  },
  {
   "lec": 14,
   "slide": 10,
   "s": "In a normal menstrual cycle, which of the following hormonal changes immediately precedes the onset of menstruation?",
   "o": [
    "A fall in progesterone and estradiol",
    "A sustained rise in progesterone",
    "A second surge of LH",
    "A rise in chorionic gonadotropin"
   ],
   "ex": "Without hCG support the corpus luteum regresses. Withdrawal of progesterone and estradiol leads to endometrial shedding.",
   "subject": "Obstetrics & Gynaecology",
   "ans": 0,
   "id": "MF2-23"
  },
  {
   "s": "An infant developed mucopurulent conjunctivitis at 12 days of age and later presented with afebrile pneumonia. Which of the following organisms was most likely acquired during delivery?",
   "o": [
    "Treponema pallidum",
    "Neisseria gonorrhoeae",
    "Haemophilus ducreyi",
    "Chlamydia trachomatis"
   ],
   "ex": "Chlamydial infection acquired in the birth canal may cause conjunctivitis in the first three weeks and subsequent pneumonia.",
   "lec": 2,
   "slide": 36,
   "subject": "Microbiology",
   "ans": 3,
   "id": "MF2-24"
  },
  {
   "s": "The glandular epithelium of the prostate develops from outgrowths of which of the following structures?",
   "o": [
    "Mesonephric duct",
    "Spongy urethra",
    "Paramesonephric duct",
    "Prostatic urethra"
   ],
   "ex": "Endodermal buds from the prostatic urethra form the glandular epithelium. The surrounding mesenchyme forms the prostatic stroma.",
   "lec": 12,
   "slide": 7,
   "subject": "Embryology",
   "ans": 3,
   "id": "MF2-25"
  },
  {
   "lec": 14,
   "slide": 11,
   "s": "Where is most of the dehydroepiandrosterone sulphate (DHEA-S) produced in the adrenal gland?",
   "o": [
    "Zona reticularis",
    "Zona fasciculata",
    "Zona glomerulosa",
    "Adrenal medulla"
   ],
   "ex": "The zona reticularis produces adrenal androgens. Sulphation of DHEA in these cells gives DHEA-S.",
   "subject": "Biochemistry",
   "ans": 0,
   "id": "MF2-26"
  },
  {
   "lec": 18,
   "slide": 11,
   "s": "What is the significance of the low rate of blood flow through the vasa recta in the concentration of urine?",
   "o": [
    "It increases glomerular filtration",
    "It limits medullary solute washout",
    "It prevents water entry into the descending limb",
    "It increases cortical oxygen demand"
   ],
   "ex": "Slow flow through the vasa recta preserves the medullary osmotic gradient while supplying the tissue.",
   "subject": "Physiology",
   "ans": 1,
   "id": "MF2-27"
  },
  {
   "s": "A mass obstructs the left renal vein close to the inferior vena cava. Drainage of which of the following veins is most directly affected?",
   "o": [
    "Left testicular vein",
    "Left external pudendal vein",
    "Left internal pudendal vein",
    "Right testicular vein"
   ],
   "ex": "The left testicular vein empties into the left renal vein. The right testicular vein drains directly into the inferior vena cava.",
   "lec": 4,
   "slide": 25,
   "subject": "Anatomy",
   "ans": 0,
   "id": "MF2-28"
  },
  {
   "lec": 30,
   "slide": 16,
   "subject": "Pathology",
   "s": "In a newborn with autosomal recessive polycystic kidney disease, which of the following abnormalities would you expect to see in the liver?",
   "o": [
    "Neonatal giant cell hepatitis",
    "Congenital hepatic fibrosis",
    "Macrovesicular steatosis",
    "Hepatic adenoma"
   ],
   "ex": "The recessive form of polycystic kidney disease can be accompanied by congenital hepatic fibrosis and dilatation of the bile ducts.",
   "ans": 1,
   "id": "MF2-29"
  },
  {
   "s": "In a histological section of the kidney, tall closely packed tubular cells in contact with the afferent arteriole form the:",
   "o": [
    "Extraglomerular mesangial cells",
    "Visceral epithelial cells",
    "Macula densa",
    "Juxtaglomerular cells"
   ],
   "ex": "The macula densa consists of modified tubular epithelial cells. The granular juxtaglomerular cells are modified smooth muscle cells in the arteriolar wall.",
   "lec": 24,
   "slide": 24,
   "subject": "Histology",
   "ans": 2,
   "id": "MF2-30"
  },
  {
   "lec": 26,
   "slide": 6,
   "s": "Which of the following best describes the fate of HIF-α in the renal erythropoietin producing cells during hypoxia?",
   "o": [
    "Its ubiquitination increases",
    "Its binding to VHL increases",
    "Its hydroxylation increases",
    "It escapes degradation"
   ],
   "ex": "Low oxygen reduces prolyl hydroxylase activity. HIF-α is stabilised and can activate transcription of the erythropoietin gene.",
   "subject": "Biochemistry",
   "ans": 3,
   "id": "MF2-31"
  },
  {
   "s": "Which of the following agents used in chronic kidney disease binds intestinal phosphate without increasing the calcium load?",
   "o": [
    "Calcium carbonate",
    "Sevelamer",
    "Sodium bicarbonate",
    "Calcitriol"
   ],
   "ex": "Sevelamer is a non-calcium phosphate-binding resin. It limits intestinal phosphate absorption without adding calcium.",
   "lec": 38,
   "slide": 20,
   "subject": "Pharmacology",
   "ans": 1,
   "id": "MF2-32"
  },
  {
   "lec": 29,
   "slide": 9,
   "s": "The bicarbonate concentration and PaCO₂ in an arterial blood sample were 12 mmol/L and 40 mmHg respectively. What is the pH of this sample? (pKa = 6.1, solubility coefficient of CO₂ = 0.03)",
   "o": [
    "6.80",
    "7.70",
    "7.10",
    "7.40"
   ],
   "ex": "The bicarbonate to dissolved CO₂ ratio is 12 ÷ (0.03 × 40) = 10. The pH is 6.1 + log₁₀(10) = 7.1.",
   "subject": "Biochemistry",
   "ans": 2,
   "id": "MF2-33"
  },
  {
   "s": "A woman with poorly controlled diabetes presents with fever and flank pain. CT shows gas within the renal parenchyma. What is the most likely diagnosis?",
   "o": [
    "Emphysematous pyelonephritis",
    "Renal papillary necrosis",
    "Xanthogranulomatous pyelonephritis",
    "Emphysematous cystitis",
    "Perinephric abscess"
   ],
   "ex": "Gas within infected renal parenchyma is characteristic of emphysematous pyelonephritis. Diabetes is an important risk factor.",
   "lec": 8,
   "slide": 23,
   "subject": "Microbiology",
   "ans": 0,
   "id": "MF2-34"
  },
  {
   "s": "Which of the following is the first histological feature that distinguishes an antral follicle from a multilaminar preantral follicle?",
   "o": [
    "Fluid spaces among granulosa cells",
    "Several layers of granulosa cells",
    "A zona pellucida around the oocyte",
    "A distinct layer of theca cells"
   ],
   "ex": "Small spaces containing follicular fluid appear between granulosa cells and merge to form the antrum.",
   "lec": 21,
   "slide": 10,
   "subject": "Histology",
   "ans": 0,
   "id": "MF2-35"
  },
  {
   "s": "What develops from the part of the female gubernaculum between the ovary and the uterus?",
   "o": [
    "Suspensory ligament of the ovary",
    "Round ligament of the uterus",
    "Ovarian ligament",
    "Broad ligament of the uterus"
   ],
   "ex": "The developing uterus divides the gubernaculum. The proximal segment forms the ovarian ligament and the distal segment becomes the round ligament.",
   "lec": 9,
   "slide": 18,
   "subject": "Embryology",
   "ans": 2,
   "id": "MF2-36"
  },
  {
   "s": "Which of the following enzymes is inhibited by an ovulation-inducing drug that increases FSH secretion by preventing the conversion of androgens to oestrogens?",
   "o": [
    "21-hydroxylase",
    "5α-reductase",
    "Cholesterol desmolase",
    "Aromatase"
   ],
   "ex": "Aromatase inhibition reduces oestrogen synthesis and relieves negative feedback on gonadotrophin secretion, promoting follicular maturation.",
   "lec": 19,
   "slide": 13,
   "subject": "Pharmacology",
   "ans": 3,
   "id": "MF2-37"
  },
  {
   "s": "A uterine tumor spreads along lymphatics accompanying the round ligament of the uterus. Which of the following groups of lymph nodes is most likely to be involved?",
   "o": [
    "Internal iliac",
    "External iliac",
    "Superficial inguinal",
    "Sacral",
    "Para-aortic"
   ],
   "ex": "Some lymphatics from the fundus travel with the round ligament to superficial inguinal nodes. Other fundal lymphatics follow the ovarian vessels to para-aortic nodes.",
   "lec": 4,
   "slide": 18,
   "subject": "Anatomy",
   "ans": 2,
   "id": "MF2-38"
  },
  {
   "lec": 31,
   "slide": 19,
   "subject": "Pathology",
   "s": "A bladder biopsy showed a flat lesion with severe urothelial atypia, frequent mitoses and loss of maturation. The basement membrane was intact. Which of the following is the most likely diagnosis?",
   "o": [
    "Benign urothelial papilloma",
    "Invasive urothelial carcinoma",
    "Low-grade papillary urothelial carcinoma",
    "Urothelial carcinoma in situ"
   ],
   "ex": "Urothelial carcinoma in situ is a flat, non-invasive lesion with cytological atypia and loss of normal maturation.",
   "ans": 3,
   "id": "MF2-39"
  },
  {
   "s": "Which of the following progestogens is combined with ethinylestradiol in the contraceptive vaginal ring?",
   "o": [
    "Norelgestromin",
    "Etonogestrel",
    "Norethisterone",
    "Medroxyprogesterone acetate"
   ],
   "ex": "The combined vaginal ring described in the lecture releases ethinylestradiol and etonogestrel. Norelgestromin is the progestogen in the combined patch.",
   "lec": 46,
   "slide": 21,
   "subject": "Pharmacology",
   "ans": 1,
   "id": "MF2-40"
  },
  {
   "lec": 28,
   "slide": 31,
   "subject": "Pathology",
   "s": "A woman presented with a rapidly enlarging breast mass. Biopsy showed cellular stroma forming leaf-like projections lined by two layers of epithelial cells. Which of the following tumours is most likely?",
   "o": [
    "Fibroadenoma",
    "Invasive lobular carcinoma",
    "Ductal carcinoma in situ",
    "Intraductal papilloma",
    "Phyllodes tumour"
   ],
   "ex": "A phyllodes tumour resembles a fibroadenoma but has more cellular stroma and characteristic leaf-like architecture.",
   "ans": 4,
   "id": "MF2-41"
  },
  {
   "lec": 26,
   "slide": 5,
   "s": "Which amino acid is mainly utilized by the proximal tubular cells for ammonium production during chronic metabolic acidosis?",
   "o": [
    "Glycine",
    "Methionine",
    "Alanine",
    "Arginine",
    "Glutamine"
   ],
   "ex": "Metabolism of one glutamine can generate two ammonium ions for excretion and two new bicarbonate ions for the blood.",
   "subject": "Biochemistry",
   "ans": 4,
   "id": "MF2-42"
  },
  {
   "s": "In a woman with galactorrhoea and amenorrhoea, stimulation of which of the following pituitary receptors reduces the elevated prolactin level?",
   "o": [
    "Dopamine D₂",
    "α₁-adrenoceptor",
    "Dopamine D₁",
    "β₂-adrenoceptor"
   ],
   "ex": "Dopamine inhibits prolactin release through D₂ receptors on anterior pituitary lactotrophs. Dopamine agonists reproduce this effect.",
   "lec": 19,
   "slide": 21,
   "subject": "Pharmacology",
   "ans": 0,
   "id": "MF2-43"
  },
  {
   "lec": 26,
   "slide": 13,
   "s": "In an elderly patient with severe muscle wasting, which of the following is least affected by muscle mass when estimating glomerular filtration rate?",
   "o": [
    "Cystatin C",
    "Creatinine",
    "Creatine",
    "Phosphocreatine"
   ],
   "ex": "Cystatin C is produced by nucleated cells. Creatinine production depends on the muscle creatine pool and may be unusually low in this patient.",
   "subject": "Biochemistry",
   "ans": 0,
   "id": "MF2-44"
  },
  {
   "s": "A young girl presented with recurrent vulvovaginitis and severe perianal itching at night. Which of the following parasites is most likely responsible?",
   "o": [
    "Trichomonas vaginalis",
    "Enterobius vermicularis",
    "Wuchereria bancrofti",
    "Schistosoma haematobium",
    "Ascaris lumbricoides"
   ],
   "ex": "Female pinworms migrate to the perianal region at night. Ectopic migration into the female genital tract can cause vaginitis.",
   "lec": 34,
   "slide": 27,
   "subject": "Microbiology",
   "ans": 1,
   "id": "MF2-45"
  },
  {
   "lec": 31,
   "slide": 47,
   "subject": "Pathology",
   "s": "In a prostatic adenocarcinoma, poorly formed and fused glands represent which of the following Gleason patterns?",
   "o": [
    "Pattern 2",
    "Pattern 3",
    "Pattern 4",
    "Pattern 5"
   ],
   "ex": "Fused, poorly formed glands are Gleason pattern 4. A Gleason score combines two pattern grades.",
   "ans": 2,
   "id": "MF2-46"
  },
  {
   "lec": 14,
   "slide": 4,
   "s": "The first steroid formed from cholesterol by the action of the side chain cleavage enzyme is:",
   "o": [
    "Androstenedione",
    "Estradiol",
    "Progesterone",
    "Pregnenolone",
    "Testosterone"
   ],
   "ex": "CYP11A1 converts cholesterol to pregnenolone in mitochondria. Further reactions generate the other steroids.",
   "subject": "Biochemistry",
   "ans": 3,
   "id": "MF2-47"
  },
  {
   "lec": 6,
   "slide": 53,
   "subject": "Pathology",
   "s": "A hysterectomy specimen showed a malignant endometrial tumor containing both carcinomatous and sarcomatous components. Which of the following is the most likely diagnosis?",
   "o": [
    "Serous carcinoma",
    "Leiomyosarcoma",
    "Clear cell carcinoma",
    "Carcinosarcoma"
   ],
   "ex": "Carcinosarcoma is a biphasic tumor with malignant epithelial and sarcomatous components.",
   "ans": 3,
   "id": "MF2-48",
   "replaced": true
  },
  {
   "lec": 13,
   "slide": 13,
   "s": "Compared to a non-pregnant woman, which of the following renal changes would you expect in a healthy woman in early pregnancy?",
   "o": [
    "Decreased renal plasma flow and increased GFR",
    "Increased renal plasma flow and decreased GFR",
    "Decreased renal plasma flow and decreased GFR",
    "Increased renal plasma flow and increased GFR"
   ],
   "ex": "Normal pregnancy increases both renal plasma flow and glomerular filtration.",
   "subject": "Obstetrics & Gynaecology",
   "ans": 3,
   "id": "MF2-49"
  },
  {
   "s": "A patient with recurrent nongonococcal urethritis was found to have a flask-shaped bacterium with a narrow terminal attachment structure. Which of the following is the likely organism?",
   "o": [
    "Mycoplasma genitalium",
    "Chlamydia trachomatis",
    "Treponema pallidum",
    "Haemophilus ducreyi"
   ],
   "ex": "Mycoplasma genitalium has a characteristic narrow terminal attachment structure and is associated with persistent or recurrent urethritis.",
   "lec": 2,
   "slide": 44,
   "subject": "Microbiology",
   "ans": 0,
   "id": "MF2-50"
  },
  {
   "lec": 26,
   "slide": 12,
   "s": "The plasma and urine concentrations of a substance are 2 mg/ml and 80 mg/ml respectively. What is the renal clearance of this substance if the urine flow is 2 ml/minute?",
   "o": [
    "20 mL/min",
    "160 mL/min",
    "40 mL/min",
    "80 mL/min"
   ],
   "ex": "Clearance is U × V ÷ P. Substitution gives 80 × 2 ÷ 2 = 80 mL/min.",
   "subject": "Physiology",
   "ans": 3,
   "id": "MF2-51"
  },
  {
   "s": "A child whose mother had genital warts at delivery developed recurrent laryngeal papillomas. Which of the following pairs of viral types is most likely responsible?",
   "o": [
    "HPV 6 and 11",
    "HPV 45 and 52",
    "HPV 31 and 33",
    "HPV 16 and 18"
   ],
   "ex": "HPV types 6 and 11 cause genital warts. Perinatal transmission can occasionally lead to recurrent respiratory papillomatosis.",
   "lec": 47,
   "slide": 4,
   "subject": "Microbiology",
   "ans": 0,
   "id": "MF2-52"
  },
  {
   "s": "Compared to oxytocin, uterotonic prostaglandins used for induction of labour have which of the following properties?",
   "o": [
    "They act for a shorter period",
    "They soften the cervix",
    "They inhibit myometrial contraction",
    "They act only at term"
   ],
   "ex": "Prostaglandins promote cervical ripening as well as uterine contraction. Oxytocin mainly stimulates contractions.",
   "lec": 33,
   "slide": 8,
   "subject": "Pharmacology",
   "ans": 1,
   "id": "MF2-53"
  },
  {
   "s": "Which of the following is a characteristic histological feature of the lactating mammary gland?",
   "o": [
    "Large ducts lined by keratinized epithelium",
    "Sparse alveoli surrounded by dense collagen",
    "Abundant adipose tissue with scattered ducts",
    "Numerous alveoli with scant intervening stroma"
   ],
   "ex": "During lactation, secretory alveoli occupy most of each lobule and only thin sheets of connective tissue separate them.",
   "lec": 21,
   "slide": 34,
   "subject": "Histology",
   "ans": 3,
   "id": "MF2-54"
  },
  {
   "lec": 37,
   "slide": 6,
   "s": "A 26-year-old woman presented with hirsutism and menstrual cycles of 55 days. Both ovaries appeared normal on ultrasound. After exclusion of other endocrine causes, which of the following is she most likely to have?",
   "o": [
    "Primary ovarian insufficiency",
    "Intrauterine adhesions",
    "Polycystic ovary syndrome",
    "Functional hypothalamic amenorrhoea"
   ],
   "ex": "Clinical hyperandrogenism and ovulatory dysfunction fulfil two diagnostic criteria for PCOS. Polycystic morphology is optional when both are present.",
   "subject": "Obstetrics & Gynaecology",
   "ans": 2,
   "id": "MF2-55"
  },
  {
   "s": "The capsid antigen detected in a fourth-generation HIV screening test is encoded by which of the following genes?",
   "o": [
    "tat",
    "gag",
    "env",
    "pol"
   ],
   "ex": "The gag gene encodes structural proteins including p24, the capsid antigen detected early in infection.",
   "lec": 47,
   "slide": 7,
   "subject": "Microbiology",
   "ans": 1,
   "id": "MF2-56"
  },
  {
   "lec": 15,
   "slide": 37,
   "s": "The arterial blood gases of a patient with repeated vomiting showed a pH of 7.51, PaCO₂ of 48 mmHg and bicarbonate of 37 mmol/L. What is the primary acid-base disturbance?",
   "o": [
    "Metabolic acidosis",
    "Metabolic alkalosis",
    "Respiratory alkalosis",
    "Respiratory acidosis"
   ],
   "ex": "The high bicarbonate accounts for the alkalemia after gastric acid loss. The increase in PaCO₂ reflects respiratory compensation.",
   "subject": "Biochemistry",
   "ans": 1,
   "id": "MF2-57"
  },
  {
   "lec": 37,
   "slide": 37,
   "s": "A man with loss of libido was found to have a high serum prolactin level and low levels of LH and testosterone. Which of the following best explains his hypogonadism?",
   "o": [
    "Increased pituitary LH secretion",
    "Primary failure of Leydig cells",
    "Suppression of hypothalamic GnRH pulses",
    "Loss of androgen negative feedback"
   ],
   "ex": "High prolactin suppresses the GnRH pulse generator. Low testosterone accompanied by low LH points to a central cause.",
   "subject": "Physiology",
   "ans": 2,
   "id": "MF2-58"
  },
  {
   "s": "What is the apical surface modification of the principal cells lining the duct of the epididymis?",
   "o": [
    "Motile cilia",
    "Stereocilia",
    "Keratin plates",
    "Flagella"
   ],
   "ex": "The epididymal duct has pseudostratified columnar epithelium with principal cells bearing long, nonmotile stereocilia.",
   "lec": 25,
   "slide": 15,
   "subject": "Histology",
   "ans": 1,
   "id": "MF2-59"
  },
  {
   "s": "What is the cause of milky urine in a patient with lymphatic filariasis?",
   "o": [
    "Leakage of lymph into the urinary tract",
    "Precipitation of urate in the bladder",
    "Loss of albumin across the glomerulus",
    "Sloughing of renal papillary tissue"
   ],
   "ex": "Rupture of lymphatic vessels into the urinary tract allows chyle to enter the urine, producing chyluria.",
   "lec": 34,
   "slide": 37,
   "subject": "Microbiology",
   "ans": 0,
   "id": "MF2-60"
  },
  {
   "lec": 31,
   "slide": 29,
   "subject": "Pathology",
   "s": "A 25-year-old man presented with a testicular germ cell tumor. Which of the following conditions in childhood would have increased his risk of developing this tumor?",
   "o": [
    "Varicocele",
    "Phimosis",
    "Hydrocele",
    "Cryptorchidism"
   ],
   "ex": "An undescended testis is a recognized risk factor for testicular germ cell tumors.",
   "ans": 3,
   "id": "MF2-61",
   "replaced": true
  },
  {
   "lec": 5,
   "slide": 6,
   "s": "During labor, stretching of the cervix by the fetal head increases the strength of uterine contractions. This is an example of:",
   "o": [
    "Negative feedback through progesterone",
    "Positive feedback through prolactin",
    "Negative feedback through oxytocin",
    "Positive feedback through oxytocin"
   ],
   "ex": "Cervical stretch triggers oxytocin release. Stronger contractions increase cervical stretch, reinforcing the original stimulus.",
   "subject": "Physiology",
   "ans": 3,
   "id": "MF2-62"
  },
  {
   "lec": 15,
   "slide": 33,
   "s": "A woman with normal GFR was found to have hypokalemia and normal anion gap metabolic acidosis. Her urine pH was 6.4. Which of the following would explain these findings?",
   "o": [
    "Increased intestinal bicarbonate loss",
    "Impaired distal H⁺ secretion",
    "Increased renal ammonium excretion",
    "Reduced alveolar ventilation"
   ],
   "ex": "Distal renal tubular acidosis impairs acid secretion. Urine remains inappropriately alkaline during systemic acidosis.",
   "subject": "Biochemistry",
   "ans": 1,
   "id": "MF2-63"
  },
  {
   "s": "A woman developed dryness of the mouth while taking immediate-release oral oxybutynin. Which of the following pharmacokinetic factors contributes to this adverse effect?",
   "o": [
    "Reduced absorption from the intestine",
    "Rapid renal elimination of the parent drug",
    "First-pass formation of an active metabolite",
    "Delayed release from an osmotic tablet"
   ],
   "ex": "First-pass metabolism of oral oxybutynin produces an active metabolite that contributes to systemic antimuscarinic effects.",
   "lec": 20,
   "slide": 11,
   "subject": "Pharmacology",
   "ans": 2,
   "id": "MF2-64"
  },
  {
   "s": "Which ducts open into the prostatic sinuses on either side of the urethral crest?",
   "o": [
    "Bulbourethral ducts",
    "Prostatic ducts",
    "Ejaculatory ducts",
    "Ducts of the seminal vesicles"
   ],
   "ex": "The prostatic ducts open into the prostatic sinuses. The paired ejaculatory ducts open on the seminal colliculus.",
   "lec": 4,
   "slide": 40,
   "subject": "Anatomy",
   "ans": 1,
   "id": "MF2-65"
  }
 ],
 [
  {
   "s": "Which of the following develops from the unfused cranial portions of the paramesonephric ducts?",
   "o": [
    "Uterine tubes",
    "Uterine cervix",
    "Upper part of the vagina",
    "Uterine fundus"
   ],
   "ex": "The cranial parts remain separate and form the uterine tubes. The fused caudal parts contribute to the uterus, cervix and upper vagina.",
   "lec": 9,
   "slide": 24,
   "subject": "Embryology",
   "ans": 0,
   "id": "MF3-01"
  },
  {
   "lec": 31,
   "slide": 8,
   "s": "Keratinizing squamous metaplasia of the urinary bladder predisposes to the development of:",
   "o": [
    "Small cell carcinoma",
    "Adenocarcinoma",
    "Papillary urothelial carcinoma",
    "Squamous cell carcinoma"
   ],
   "ex": "Chronic irritation can induce keratinizing squamous metaplasia, which increases the risk of squamous cell carcinoma.",
   "subject": "Pathology",
   "ans": 3,
   "id": "MF3-02"
  },
  {
   "s": "A young man presented with arthritis and conjunctivitis following nongonococcal urethritis. Which of the following organisms is most likely responsible?",
   "o": [
    "Trichomonas vaginalis",
    "Treponema pallidum",
    "Haemophilus ducreyi",
    "Chlamydia trachomatis"
   ],
   "ex": "Urethritis followed by arthritis and conjunctivitis is the classical presentation of reactive arthritis associated with Chlamydia trachomatis.",
   "lec": 2,
   "slide": 34,
   "subject": "Microbiology",
   "ans": 3,
   "id": "MF3-03"
  },
  {
   "lec": 17,
   "slide": 30,
   "s": "Which of the following changes in serum calcium, phosphate and parathyroid hormone (PTH) levels would you expect in advanced chronic renal failure with secondary hyperparathyroidism?",
   "o": [
    "High calcium, high phosphate and low PTH",
    "Low calcium, high phosphate and low PTH",
    "Low calcium, high phosphate and high PTH",
    "High calcium, low phosphate and high PTH"
   ],
   "ex": "Phosphate retention and reduced calcitriol lower serum calcium and stimulate parathyroid hormone secretion.",
   "subject": "Biochemistry",
   "ans": 2,
   "id": "MF3-04"
  },
  {
   "s": "Which of the following prevents leakage of urine between the superficial cells of the urinary bladder epithelium?",
   "o": [
    "Tight junctions",
    "Desmosomes",
    "Hemidesmosomes",
    "Gap junctions"
   ],
   "ex": "Tight junctions seal the space between adjacent urothelial cells, restricting the passage of urine into the underlying tissue.",
   "lec": 24,
   "slide": 27,
   "subject": "Histology",
   "ans": 0,
   "id": "MF3-05"
  },
  {
   "s": "Apart from glomerular filtration, which of the following processes accounts for the rapid renal excretion of penicillin?",
   "o": [
    "Passive tubular reabsorption",
    "Active tubular secretion",
    "Binding to plasma proteins",
    "Active tubular reabsorption"
   ],
   "ex": "Active transport of penicillin from blood into the tubular lumen contributes to its rapid urinary excretion.",
   "lec": 38,
   "slide": 7,
   "subject": "Pharmacology",
   "ans": 1,
   "id": "MF3-06"
  },
  {
   "lec": 29,
   "slide": 11,
   "s": "Compared to oxyhemoglobin, deoxyhemoglobin is a better buffer because it has a higher affinity for:",
   "o": [
    "Sodium ions",
    "Oxygen",
    "Hydrogen ions",
    "Bicarbonate ions"
   ],
   "ex": "Histidine residues in deoxyhemoglobin bind hydrogen ions more readily, helping to buffer the acid generated in tissue capillaries.",
   "subject": "Biochemistry",
   "ans": 2,
   "id": "MF3-07"
  },
  {
   "s": "Which of the following agents lowers plasma potassium by stimulating β₂ receptors and increasing cellular uptake of potassium?",
   "o": [
    "Sodium bicarbonate",
    "Insulin",
    "Sodium polystyrene sulphonate",
    "Salbutamol",
    "Calcium gluconate"
   ],
   "ex": "Salbutamol stimulates β₂ receptors and shifts potassium into cells. Insulin also promotes cellular uptake through a different receptor.",
   "lec": 38,
   "slide": 21,
   "subject": "Pharmacology",
   "ans": 3,
   "id": "MF3-08"
  },
  {
   "s": "Where does lymph from the skin of the scrotum drain initially?",
   "o": [
    "Para-aortic",
    "Superficial inguinal",
    "Deep inguinal",
    "Internal iliac"
   ],
   "ex": "The scrotal skin drains to the superficial inguinal nodes. The testis drains along the testicular vessels to the para-aortic nodes.",
   "lec": 4,
   "slide": 25,
   "subject": "Anatomy",
   "ans": 1,
   "id": "MF3-09"
  },
  {
   "lec": 30,
   "slide": 39,
   "s": "You receive a nephrectomy specimen for a papillary renal cell carcinoma. Which of the following microscopic features would you expect to see?",
   "o": [
    "Finger-like projections with fibrovascular cores",
    "Solid nests of uniform oncocytic cells",
    "Sheets of blastemal cells with primitive tubules",
    "Keratin pearls with intercellular bridges"
   ],
   "ex": "The papillae of papillary renal cell carcinoma consist of fibrovascular cores covered by tumor cells.",
   "subject": "Pathology",
   "ans": 0,
   "id": "MF3-10"
  },
  {
   "lec": 14,
   "slide": 10,
   "s": "At 14 weeks of gestation, which of the following is the main source of progesterone?",
   "o": [
    "Placenta",
    "Maternal adrenal cortex",
    "Fetal adrenal cortex",
    "Corpus luteum"
   ],
   "ex": "The placenta takes over progesterone production from the corpus luteum at about 7–9 weeks of pregnancy.",
   "subject": "Obstetrics & Gynaecology",
   "ans": 0,
   "id": "MF3-11"
  },
  {
   "lec": 29,
   "slide": 13,
   "s": "In which segment of the nephron is the largest amount of filtered bicarbonate reabsorbed?",
   "o": [
    "Proximal convoluted tubule",
    "Collecting duct",
    "Thick ascending limb of loop of Henle",
    "Distal convoluted tubule"
   ],
   "ex": "The proximal tubule reclaims roughly 80–90% of the filtered bicarbonate load.",
   "subject": "Biochemistry",
   "ans": 0,
   "id": "MF3-12"
  },
  {
   "s": "The effect of mirabegron on the detrusor muscle is mediated by:",
   "o": [
    "Stimulation of β₃ receptors",
    "Blockade of M₃ receptors",
    "Stimulation of β₂ receptors",
    "Blockade of α₁ receptors"
   ],
   "ex": "Mirabegron selectively stimulates β₃ adrenoceptors, promoting detrusor relaxation during bladder filling.",
   "lec": 20,
   "slide": 7,
   "subject": "Pharmacology",
   "ans": 0,
   "id": "MF3-13"
  },
  {
   "lec": 6,
   "slide": 46,
   "s": "Which of the following is a characteristic histological feature of an endometrial polyp?",
   "o": [
    "Closely packed glands with scanty stroma",
    "Endometrial glands deep in the myometrium",
    "Thick-walled vessels in fibrotic stroma",
    "Interlacing bundles of smooth muscle cells"
   ],
   "ex": "An endometrial polyp contains elongated or cystically dilated glands in fibrous stroma with characteristic thick-walled vessels.",
   "subject": "Pathology",
   "ans": 2,
   "id": "MF3-14"
  },
  {
   "lec": 26,
   "slide": 15,
   "s": "What is the advantage of expressing urinary albumin concentration as a ratio to urinary creatinine in a spot urine sample?",
   "o": [
    "Measures total urinary protein",
    "Corrects for variation in urine dilution",
    "Detects free light chains in urine",
    "Measures the glomerular filtration rate"
   ],
   "ex": "The concentration of both albumin and creatinine varies with water excretion. Taking their ratio reduces the effect of urine dilution.",
   "subject": "Biochemistry",
   "ans": 1,
   "id": "MF3-15"
  },
  {
   "lec": 28,
   "slide": 28,
   "s": "What is the characteristic microscopic appearance of a fibroadenoma of the breast?",
   "o": [
    "Ducts containing central necrotic material",
    "Compressed ducts in loose myxoid stroma",
    "Invasive nests of cells in dense fibrous stroma",
    "Dilated ducts filled with foamy macrophages"
   ],
   "ex": "A fibroadenoma contains both glandular and stromal elements. The loose myxoid stroma compresses the ducts.",
   "subject": "Pathology",
   "ans": 1,
   "id": "MF3-16"
  },
  {
   "lec": 26,
   "slide": 12,
   "s": "In a healthy individual the inulin clearance is 120 ml/minute. If the plasma concentration of inulin is 2 mg/dl, how much inulin is excreted in the urine per minute?",
   "o": [
    "0.6 mg",
    "240 mg",
    "60 mg",
    "2.4 mg"
   ],
   "ex": "Inulin is freely filtered and undergoes no tubular transport. Multiply 120 ml/min by 0.02 mg/ml to get 2.4 mg/min.",
   "subject": "Biochemistry",
   "ans": 3,
   "id": "MF3-17"
  },
  {
   "s": "During fetal life, spermatogonia develop from:",
   "o": [
    "Mesonephric tubular cell",
    "Primordial germ cell",
    "Interstitial cell",
    "Sex cord cell"
   ],
   "ex": "Primordial germ cells differentiate into spermatogonia. The supporting Sertoli cells arise from sex cord cells.",
   "lec": 9,
   "slide": 11,
   "subject": "Embryology",
   "ans": 1,
   "id": "MF3-18"
  },
  {
   "lec": 15,
   "slide": 15,
   "s": "In which of the following conditions is metabolic acidosis associated with a NORMAL anion gap?",
   "o": [
    "Methanol poisoning",
    "Ethylene glycol poisoning",
    "Lactic acidosis",
    "Diabetic ketoacidosis",
    "Severe diarrhea"
   ],
   "ex": "Loss of bicarbonate in stool is offset by an increase in plasma chloride. The other conditions add unmeasured anions.",
   "subject": "Biochemistry",
   "ans": 4,
   "id": "MF3-19"
  },
  {
   "s": "Which of the following agents used in the treatment of urge incontinence is activated by plasma esterases?",
   "o": [
    "Oxybutynin",
    "Tolterodine",
    "Fesoterodine",
    "Darifenacin",
    "Solifenacin"
   ],
   "ex": "Plasma esterases activate fesoterodine. Tolterodine forms its active metabolite in the liver.",
   "lec": 20,
   "slide": 12,
   "subject": "Pharmacology",
   "ans": 2,
   "id": "MF3-20"
  },
  {
   "lec": 18,
   "slide": 19,
   "s": "A patient started passing large amounts of dilute urine following pituitary surgery. On administration of ADH the urine became concentrated. What is the most likely cause of his polyuria?",
   "o": [
    "Increased release of aldosterone",
    "Decreased release of ADH",
    "Defective renal ADH receptors",
    "Increased glucose concentration in the filtrate"
   ],
   "ex": "The concentrating response shows that the collecting ducts can respond to ADH. The history is consistent with central diabetes insipidus.",
   "subject": "Physiology",
   "ans": 1,
   "id": "MF3-21"
  },
  {
   "lec": 6,
   "slide": 30,
   "s": "Which of the following features in a cervical Pap smear would suggest a high grade squamous intraepithelial lesion (HSIL)?",
   "o": [
    "Metaplastic cells with uniform round nuclei",
    "Endocervical cells arranged in regular honeycomb sheets",
    "Mature squamous cells with small pyknotic nuclei",
    "Intermediate cells with perinuclear halos and mild atypia",
    "Small cells with markedly hyperchromatic irregular nuclei"
   ],
   "ex": "HSIL cells are about the size of parabasal cells. Their nuclei have irregular contours, coarse chromatin and marked hyperchromasia.",
   "subject": "Pathology",
   "ans": 4,
   "id": "MF3-22"
  },
  {
   "s": "On a CT scan, the hilum of the right kidney faces anteriorly. Which of the following most likely failed to occur during its development?",
   "o": [
    "Branching of the ureteric bud",
    "Medial rotation of the kidney",
    "Lateral rotation of the kidney",
    "Regression of the fetal renal arteries"
   ],
   "ex": "The hilum initially faces anteriorly. As the kidney ascends it normally rotates 90 degrees medially.",
   "lec": 3,
   "slide": 22,
   "subject": "Embryology",
   "ans": 1,
   "id": "MF3-23"
  },
  {
   "lec": 31,
   "slide": 40,
   "s": "Which of the following best describes the histological appearance of benign prostatic hyperplasia?",
   "o": [
    "Nodular proliferation of glands and stroma",
    "Sheets of atypical cells without gland formation",
    "Infiltration by small glands lacking basal cells",
    "Diffuse proliferation of stroma with loss of glands"
   ],
   "ex": "Benign prostatic hyperplasia produces nodules composed of both glandular and stromal tissue.",
   "subject": "Pathology",
   "ans": 0,
   "id": "MF3-24"
  },
  {
   "s": "A child with obstructive uropathy developed hyperammonaemia following a urinary tract infection with Proteus mirabilis. Which of the following bacterial enzymes is responsible?",
   "o": [
    "Protease",
    "Urease",
    "Oxidase",
    "Catalase"
   ],
   "ex": "Urease splits urea, releasing ammonia. In urinary obstruction, absorption of this ammonia can raise its concentration in blood.",
   "lec": 8,
   "slide": 21,
   "subject": "Microbiology",
   "ans": 1,
   "id": "MF3-25"
  },
  {
   "lec": 35,
   "slide": 53,
   "s": "In a kidney biopsy from a patient with long-standing diabetes mellitus, which of the following glomerular changes would you expect to see?",
   "o": [
    "Dilatation of Bowman’s space",
    "Loss of mesangial matrix",
    "Thinning of the basement membrane",
    "Nodular mesangial sclerosis"
   ],
   "ex": "In diabetic nephropathy, expansion of the mesangial matrix can lead to nodular glomerulosclerosis.",
   "subject": "Pathology",
   "ans": 3,
   "id": "MF3-26"
  },
  {
   "s": "In the seminiferous tubule, phagocytosis of the excess cytoplasm of spermatids is carried out by:",
   "o": [
    "Sertoli cells",
    "Leydig cells",
    "Spermatogonia",
    "Primary spermatocytes"
   ],
   "ex": "Sertoli cells remove excess spermatid cytoplasm during sperm maturation. They also nourish developing germ cells.",
   "lec": 25,
   "slide": 7,
   "subject": "Histology",
   "ans": 0,
   "id": "MF3-27"
  },
  {
   "lec": 28,
   "slide": 52,
   "s": "Apart from tubule formation and nuclear pleomorphism, which of the following is assessed in the Nottingham grading of invasive breast carcinoma?",
   "o": [
    "Tumor size",
    "Estrogen receptor status",
    "Mitotic count",
    "Lymph node involvement",
    "Lymphovascular invasion"
   ],
   "ex": "The Nottingham grade combines scores for tubule formation, nuclear pleomorphism and mitotic count.",
   "subject": "Pathology",
   "ans": 2,
   "id": "MF3-28"
  },
  {
   "s": "In the female, the greater vestibular gland is found in the same perineal pouch as which of the following structures?",
   "o": [
    "Deep transverse perineal muscle",
    "Urethrovaginal sphincter",
    "Bulb of the vestibule",
    "Compressor urethrae"
   ],
   "ex": "The greater vestibular glands and the bulbs of the vestibule lie in the superficial perineal pouch. The other structures lie in the deep pouch.",
   "lec": 4,
   "slide": 28,
   "subject": "Anatomy",
   "ans": 2,
   "id": "MF3-29"
  },
  {
   "s": "How would you identify an egg of Schistosoma haematobium in a urine specimen?",
   "o": [
    "An operculum at one end",
    "A flattened surface on one side",
    "A terminal spine",
    "A prominent lateral spine"
   ],
   "ex": "The oval, nonoperculated egg has a characteristic spine at its posterior pole.",
   "lec": 34,
   "slide": 14,
   "subject": "Microbiology",
   "ans": 2,
   "id": "MF3-30"
  },
  {
   "lec": 30,
   "slide": 19,
   "s": "A young patient with a cerebellar hemangioblastoma was found to have bilateral renal cell carcinomas. Which of the following conditions is he likely to have?",
   "o": [
    "Tuberous sclerosis",
    "Von Hippel-Lindau disease",
    "Acquired cystic kidney disease",
    "Autosomal dominant polycystic kidney disease"
   ],
   "ex": "The combination of central nervous system hemangioblastomas and bilateral renal cell carcinomas is typical of von Hippel-Lindau disease.",
   "subject": "Pathology",
   "ans": 1,
   "id": "MF3-31"
  },
  {
   "s": "Compared to the proximal convoluted tubule, which of the following is a feature of the distal convoluted tubule in a histological section?",
   "o": [
    "Wider lumen",
    "More numerous microvilli",
    "More prominent brush border",
    "Taller epithelial cells"
   ],
   "ex": "The distal tubule has smaller cuboidal cells with few microvilli and a wider lumen. A prominent brush border narrows the apparent lumen of the proximal tubule.",
   "lec": 24,
   "slide": 15,
   "subject": "Histology",
   "ans": 0,
   "id": "MF3-32"
  },
  {
   "lec": 6,
   "slide": 57,
   "s": "Which of the following is a characteristic macroscopic feature of a uterine leiomyoma?",
   "o": [
    "Soft yellow cut surface",
    "Multiple mucin-filled cysts",
    "Whorled gray-white cut surface",
    "Irregular infiltrating margin"
   ],
   "ex": "A leiomyoma is usually well circumscribed and has a gray-white whorled appearance on sectioning.",
   "subject": "Pathology",
   "ans": 2,
   "id": "MF3-33"
  },
  {
   "lec": 17,
   "slide": 10,
   "s": "In a patient with reduced renal perfusion, which of the following actions of angiotensin II helps to maintain the glomerular filtration rate?",
   "o": [
    "Dilatation of the efferent arteriole",
    "Contraction of the mesangial cells",
    "Constriction of the afferent arteriole",
    "Constriction of the efferent arteriole"
   ],
   "ex": "Preferential efferent arteriolar constriction helps maintain glomerular capillary pressure during reduced renal perfusion.",
   "subject": "Physiology",
   "ans": 3,
   "id": "MF3-34"
  },
  {
   "s": "Which of the following best describes the action of sildenafil in the corpus cavernosum?",
   "o": [
    "Stimulation of cyclic AMP synthesis",
    "Inhibition of cyclic GMP breakdown",
    "Stimulation of cyclic GMP breakdown",
    "Inhibition of cyclic AMP breakdown"
   ],
   "ex": "Sildenafil inhibits phosphodiesterase type 5, preserving cyclic GMP and prolonging smooth muscle relaxation.",
   "lec": 19,
   "slide": 29,
   "subject": "Pharmacology",
   "ans": 1,
   "id": "MF3-35"
  },
  {
   "lec": 45,
   "slide": 11,
   "s": "Which of the following casts may be seen in the urine of a healthy individual following vigorous exercise?",
   "o": [
    "Waxy casts",
    "Hyaline casts",
    "White blood cell casts",
    "Renal tubular epithelial cell casts",
    "Red blood cell casts"
   ],
   "ex": "Hyaline casts contain protein without cells and may appear transiently after exercise or dehydration.",
   "subject": "Pathology",
   "ans": 1,
   "id": "MF3-36"
  },
  {
   "lec": 5,
   "slide": 22,
   "s": "Where is lactose synthesized in the secretory cells of the mammary gland?",
   "o": [
    "Golgi apparatus",
    "Rough endoplasmic reticulum",
    "Smooth endoplasmic reticulum",
    "Mitochondria"
   ],
   "ex": "Lactose synthetase acts within the Golgi lumen. Milk proteins such as casein are synthesized in the rough endoplasmic reticulum.",
   "subject": "Obstetrics & Gynaecology",
   "ans": 0,
   "id": "MF3-37"
  },
  {
   "lec": 18,
   "slide": 17,
   "s": "A healthy man lost about one liter of blood following an accident. Which of the following changes would stimulate the release of ADH before any change in plasma osmolality?",
   "o": [
    "Increased pressure in the carotid sinus",
    "Increased firing of cardiopulmonary stretch receptors",
    "Increased stretch of the left atrium",
    "Decreased firing of arterial baroreceptors"
   ],
   "ex": "Blood loss reduces stretch receptor activity. The fall in baroreceptor input stimulates ADH release even without an osmotic stimulus.",
   "subject": "Physiology",
   "ans": 3,
   "id": "MF3-38"
  },
  {
   "lec": 31,
   "slide": 34,
   "s": "A 26-year-old man presented with a testicular swelling. Which of the following serum markers is most likely to be markedly elevated if the tumor contains choriocarcinoma?",
   "o": [
    "Alpha fetoprotein",
    "Carcinoembryonic antigen",
    "Prostate specific antigen",
    "Beta human chorionic gonadotropin"
   ],
   "ex": "The choriocarcinoma component of a testicular germ cell tumor produces beta human chorionic gonadotropin.",
   "subject": "Pathology",
   "ans": 3,
   "id": "MF3-39"
  },
  {
   "lec": 14,
   "slide": 3,
   "s": "Which hormone is responsible for the positive feedback that produces the midcycle surge of LH?",
   "o": [
    "Estradiol",
    "Follicle stimulating hormone",
    "Inhibin B",
    "Prolactin",
    "Progesterone"
   ],
   "ex": "Sustained high estradiol from the dominant follicle switches feedback to positive, producing the preovulatory LH surge.",
   "subject": "Physiology",
   "ans": 0,
   "id": "MF3-40"
  },
  {
   "s": "A 25-year-old man sustained a pelvic fracture with rupture of the membranous urethra above the perineal membrane. Extravasated urine can spread into which of the following spaces?",
   "o": [
    "Superficial perineal pouch",
    "Ischioanal fossa",
    "Rectovesical pouch",
    "Retropubic space"
   ],
   "ex": "Urine from a tear above the perineal membrane can track through the deep pouch into the extraperitoneal retropubic space.",
   "lec": 4,
   "slide": 32,
   "subject": "Anatomy",
   "ans": 3,
   "id": "MF3-41"
  },
  {
   "s": "An endometrial biopsy on day 21 of a normal 28-day menstrual cycle is likely to show which of the following glandular changes?",
   "o": [
    "Straight glands with frequent mitoses",
    "Atrophic glands lined by flattened cells",
    "Sacculated glands containing secretions",
    "Fragmentation of glands with hemorrhage"
   ],
   "ex": "Day 21 falls in the secretory phase. The glands become tortuous and sacculated, and secretions accumulate in their lumina.",
   "lec": 21,
   "slide": 26,
   "subject": "Histology",
   "ans": 2,
   "id": "MF3-42"
  },
  {
   "s": "Compared to clomiphene citrate, third generation aromatase inhibitors used for induction of ovulation are characterized by:",
   "o": [
    "Longer half-life and higher risk of multiple pregnancy",
    "Shorter half-life and lower risk of multiple pregnancy",
    "Shorter half-life and higher risk of multiple pregnancy",
    "Longer half-life and lower risk of multiple pregnancy"
   ],
   "ex": "The lecture lists a shorter half-life and fewer multiple pregnancies with aromatase inhibitors than with clomiphene citrate.",
   "lec": 19,
   "slide": 13,
   "subject": "Pharmacology",
   "ans": 1,
   "id": "MF3-43"
  },
  {
   "s": "What is the commonest causative organism in both uncomplicated and complicated urinary tract infections?",
   "o": [
    "Enterococcus faecalis",
    "Pseudomonas aeruginosa",
    "Proteus mirabilis",
    "Escherichia coli",
    "Klebsiella pneumoniae"
   ],
   "ex": "Uropathogenic E. coli accounts for the largest proportion of infections in both groups.",
   "lec": 8,
   "slide": 16,
   "subject": "Microbiology",
   "ans": 3,
   "id": "MF3-44"
  },
  {
   "s": "Which of the following changes occurs in uterine smooth muscle following stimulation of β₂ receptors by ritodrine?",
   "o": [
    "Decreased cyclic AMP and increased intracellular calcium",
    "Increased cyclic AMP and increased intracellular calcium",
    "Increased cyclic AMP and decreased intracellular calcium",
    "Decreased cyclic AMP and decreased intracellular calcium"
   ],
   "ex": "β₂ receptor stimulation activates adenylate cyclase. The resulting rise in cyclic AMP lowers intracellular calcium and relaxes the myometrium.",
   "lec": 33,
   "slide": 10,
   "subject": "Pharmacology",
   "ans": 2,
   "id": "MF3-45"
  },
  {
   "lec": 26,
   "slide": 13,
   "s": "Two healthy men of the same age have the same GFR. Which of the following explains a higher serum creatinine level in one of them?",
   "o": [
    "Increased tubular secretion of creatinine",
    "Decreased creatine production",
    "Greater muscle mass",
    "Lower meat intake"
   ],
   "ex": "Creatinine is formed from the creatine pool in muscle. Greater muscle mass increases its production at the same GFR.",
   "subject": "Biochemistry",
   "ans": 2,
   "id": "MF3-46"
  },
  {
   "lec": 14,
   "slide": 2,
   "s": "How does GnRH reach the anterior pituitary from the hypothalamus?",
   "o": [
    "Hypothalamo-hypophyseal tract",
    "Cavernous sinus",
    "Inferior hypophyseal arteries",
    "Hypothalamo-hypophyseal portal vessels"
   ],
   "ex": "GnRH reaches the anterior pituitary through the portal circulation. The neural tract carries oxytocin and ADH to the posterior pituitary.",
   "subject": "Physiology",
   "ans": 3,
   "id": "MF3-47"
  },
  {
   "s": "Which of the following gives rise to the muscular coat of the urinary bladder?",
   "o": [
    "Intermediate mesoderm",
    "Paraxial mesoderm",
    "Splanchnic mesoderm",
    "Somatic mesoderm",
    "Endoderm"
   ],
   "ex": "The splanchnic mesoderm forms the muscular and serous coats of the bladder. Endoderm gives rise to most of its epithelial lining.",
   "lec": 3,
   "slide": 35,
   "subject": "Embryology",
   "ans": 2,
   "id": "MF3-48"
  },
  {
   "s": "What is the function of HIV protease?",
   "o": [
    "Synthesis of DNA from viral RNA",
    "Integration of viral DNA into host DNA",
    "Cleavage of viral polyproteins",
    "Fusion of viral and host cell membranes"
   ],
   "ex": "HIV protease cleaves the polyproteins encoded by gag and pol into functional viral proteins.",
   "lec": 47,
   "slide": 7,
   "subject": "Microbiology",
   "ans": 2,
   "id": "MF3-49"
  },
  {
   "s": "The endocervical canal is lined by which of the following types of epithelium?",
   "o": [
    "Pseudostratified columnar",
    "Simple cuboidal",
    "Transitional",
    "Simple columnar",
    "Stratified squamous"
   ],
   "ex": "Tall mucus-secreting columnar cells line the endocervix. Nonkeratinized stratified squamous epithelium covers the ectocervix.",
   "lec": 21,
   "slide": 28,
   "subject": "Histology",
   "ans": 3,
   "id": "MF3-50"
  },
  {
   "s": "In a patient with gonococcal urethritis, which of the following would you expect to see in a Gram-stained smear of urethral discharge?",
   "o": [
    "Gram-positive diplococci within neutrophils",
    "Gram-positive cocci in clusters",
    "Gram-negative bacilli within epithelial cells",
    "Gram-negative diplococci within neutrophils"
   ],
   "ex": "Gonococci characteristically appear as Gram-negative diplococci inside neutrophils in urethral discharge.",
   "lec": 2,
   "slide": 20,
   "subject": "Microbiology",
   "ans": 3,
   "id": "MF3-51"
  },
  {
   "lec": 13,
   "slide": 9,
   "s": "One of the main actions of estrogen on the breast during pregnancy is to stimulate:",
   "o": [
    "Copious secretion of milk by the alveoli",
    "Contraction of myoepithelial cells",
    "Synthesis of milk proteins after delivery",
    "Growth of the duct system"
   ],
   "ex": "Estrogen promotes mammary duct development. Oxytocin contracts myoepithelial cells during milk ejection.",
   "subject": "Physiology",
   "ans": 3,
   "id": "MF3-52"
  },
  {
   "s": "The permanent kidney begins to develop in which of the following weeks of intrauterine life?",
   "o": [
    "Seventh",
    "Ninth",
    "Fifth",
    "Third"
   ],
   "ex": "The metanephros begins to develop in the fifth week. It starts functioning about four weeks later.",
   "lec": 3,
   "slide": 14,
   "subject": "Embryology",
   "ans": 2,
   "id": "MF3-53"
  },
  {
   "lec": 14,
   "slide": 8,
   "s": "In the seminiferous tubules, the effect of FSH on spermatogenesis is mediated through:",
   "o": [
    "Sertoli cells",
    "Primary spermatocytes",
    "Spermatids",
    "Leydig cells",
    "Spermatogonia"
   ],
   "ex": "Sertoli cells express FSH receptors and support the developing germ cells in response to the hormone.",
   "subject": "Physiology",
   "ans": 0,
   "id": "MF3-54"
  },
  {
   "lec": 27,
   "slide": 47,
   "s": "Which of the following best describes the usual chromosomal origin of a complete hydatidiform mole?",
   "o": [
    "Equal maternal and paternal contributions",
    "Two paternal sets and one maternal set",
    "Maternal chromosomes only",
    "Paternal chromosomes only"
   ],
   "ex": "In the usual complete mole, a sperm fertilizes an ovum lacking maternal nuclear DNA. The paternal chromosomes then duplicate.",
   "subject": "Pathology",
   "ans": 3,
   "id": "MF3-55"
  },
  {
   "s": "The regular use of combined oral contraceptive pills produces which of the following changes in the endometrium?",
   "o": [
    "Endometrial hyperplasia",
    "Thin inactive endometrium",
    "Proliferative endometrium",
    "Secretory endometrium with tortuous glands"
   ],
   "ex": "Combined hormonal contraceptives suppress ovulation and maintain a thin, inactive endometrium.",
   "lec": 46,
   "slide": 15,
   "subject": "Pharmacology",
   "ans": 1,
   "id": "MF3-56"
  },
  {
   "s": "During an operation in the ischioanal fossa, the inferior rectal nerve was injured. Which of the following muscles is most likely to be affected?",
   "o": [
    "Ischiocavernosus",
    "External anal sphincter",
    "Internal anal sphincter",
    "External urethral sphincter",
    "Bulbospongiosus"
   ],
   "ex": "The inferior rectal branch of the pudendal nerve supplies the external anal sphincter and carries sensation from the perianal skin.",
   "lec": 4,
   "slide": 5,
   "subject": "Anatomy",
   "ans": 1,
   "id": "MF3-57"
  },
  {
   "lec": 14,
   "slide": 10,
   "s": "Which of the following changes would you expect in the cervical mucus on day 21 as compared to day 14 of a normal 28-day menstrual cycle?",
   "o": [
    "Increased permeability to spermatozoa",
    "Increased stretchability",
    "Increased viscosity",
    "Increased water content"
   ],
   "ex": "Progesterone predominates in the luteal phase and thickens cervical mucus. Around ovulation, estrogen makes it watery and more penetrable to sperm.",
   "subject": "Obstetrics & Gynaecology",
   "ans": 2,
   "id": "MF3-58"
  },
  {
   "lec": 14,
   "slide": 6,
   "s": "Which of the following shows the correct sequence in the conversion of dehydroepiandrosterone (DHEA) to dihydrotestosterone (DHT) via testosterone?",
   "o": [
    "DHEA → androstenedione → testosterone → DHT",
    "DHEA → estrone → testosterone → DHT",
    "DHEA → pregnenolone → testosterone → DHT",
    "DHEA → progesterone → testosterone → DHT"
   ],
   "ex": "DHEA is converted to androstenedione and then testosterone. The final step is reduction of testosterone by 5α-reductase.",
   "subject": "Biochemistry",
   "ans": 0,
   "id": "MF3-59"
  },
  {
   "lec": 27,
   "slide": 11,
   "s": "A 24-year-old woman presented with acute abdominal pain due to ovarian torsion. Which of the following changes would you expect to see in the ovary?",
   "o": [
    "Hemorrhagic infarction",
    "Follicular hyperplasia",
    "Granulomatous inflammation",
    "Squamous metaplasia"
   ],
   "ex": "Torsion interferes with the ovarian blood supply. The ovary becomes dark and enlarged as hemorrhagic infarction develops.",
   "subject": "Pathology",
   "ans": 0,
   "id": "MF3-60"
  }
 ]
];
