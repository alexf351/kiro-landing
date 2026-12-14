// Editorial illustrations for topics without a product logo.
// The common stroke and offset match the original pencil motif.
const illustration = (angle, paths) =>
  `<g transform="translate(936 314) rotate(${angle})" stroke="#191338" stroke-linejoin="round" stroke-linecap="round" stroke-width="13" fill="#ffdd63">${paths}</g>`;

export const illustrations = {
  dialog: illustration(-8, `
    <path d="M-201-125q0-46 46-46H67q46 0 46 46V6q0 46-46 46H-77l-75 65V52q-49 0-49-46Z" fill="white"/>
    <path d="M-145-101H48m-193 58H-60" fill="none" stroke-width="20"/>
    <path d="M-42 17q0-42 42-42h162q42 0 42 42v94q0 41-41 41v59l-69-59H0q-42 0-42-41Z" fill="#54e7c3"/>
    <path d="M38 65h1m41 0h1m41 0h1" stroke-width="20"/>`),
  photo: illustration(9, `
    <rect x="-171" y="-163" width="320" height="352" rx="18" transform="rotate(-24)"/>
    <rect x="-142" y="-189" width="325" height="370" rx="19" fill="white"/>
    <rect x="-110" y="-154" width="260" height="232" rx="8" fill="#82ceff"/>
    <circle cx="73" cy="-91" r="32"/>
    <path d="M-110 78V18l80-83L33 3l40-30 77 75v30Z" fill="#66e7b0"/>`),
  mail: illustration(-11, `
    <rect x="-194" y="-129" width="388" height="270" rx="30" fill="#ffcc50"/>
    <path d="M-176 126-32-13H32l144 139" fill="#ffe597"/>
    <path d="M-190-110-25 25Q0 45 25 25L190-110q-5-19-32-19h-316q-27 0-32 19Z" fill="#fff6ce"/>
    <circle cx="141" cy="-109" r="71" fill="#fff"/><path d="M110-105l22 21 40-48" fill="none" stroke-width="17"/>`),
  scale: illustration(0, `
    <path d="M0-139v310M-179-93l358-46M-143-96l-61 132h124Zm289-35L85 1h124Z" fill="none"/>
    <path d="M-215 33h147c-9 95-138 95-147 0M73-2h147C211 93 82 93 73-2Z"/>
    <rect x="-101" y="157" width="202" height="39" rx="18" fill="white"/><circle cy="-116" r="32"/>`),
  code: illustration(-9, `
    <rect x="-192" y="-160" width="384" height="320" rx="45" fill="#292052"/>
    <path d="M-99-61-155 0l56 61M99-61l56 61-56 61" fill="none" stroke="white" stroke-width="25"/>
    <path d="M34-93-34 93" stroke="#67efbd" stroke-width="26"/>`),
  books: illustration(-8, `
    <path d="M-181 0q-74 0-74 75t74 75H95V0Z" transform="translate(40 25)" fill="white"/>
    <path d="M146 26H-134q-72 0-72 75t72 75H146v-32h-277q-39 0-39-43t39-43H146Z" fill="#7544ed"/>
    <path d="M161-129q54 0 54 68t-54 68H-140v-136Z" fill="white"/>
    <path d="M-140-139H140q74 0 74 75t-74 75H-140v-32h279q39 0 39-43t-39-43H-140Z"/>
    <path d="M-75-63h59V58l-30-25-29 25Z" fill="#ff8066"/>`),
  lock: illustration(-9, `
    <path d="M-119 10v-97a119 119 0 0 1 238 0v97H73v-97a73 73 0 0 0-146 0v97Z" fill="white"/>
    <rect x="-163" y="-44" width="326" height="245" rx="46"/>
    <path d="M-15 92a38 38 0 1 1 30 0l12 52h-54Z" fill="#191338"/>`),
  diploma: illustration(-9, `
    <rect x="-208" y="-157" width="416" height="298" rx="20" fill="white"/>
    <path d="M-145-88H145M-145-22H-4M-145 49h66" stroke-width="22"/>
    <path d="M62 97 37 204l57-22 54 22-11-114Z" fill="#ff8066"/>
    <circle cx="100" cy="69" r="78"/><circle cx="100" cy="69" r="41" fill="#fff3ad"/>`),
  clock: illustration(8, `
    <circle r="194"/><circle r="156" fill="white"/>
    <path d="M0-104V0l83 55" fill="none" stroke-width="24"/><circle r="22" fill="#8c6bff"/>`),
  calculator: illustration(-10, `
    <rect x="-145" y="-205" width="290" height="410" rx="40" fill="#a68aff"/>
    <rect x="-103" y="-160" width="206" height="80" rx="10" fill="white"/>
    <path d="M-98-17h44M-76-39V5M42-17h44M-94 76l36 36m-36 0 36-36" stroke-width="16"/>
    <rect x="9" y="43" width="98" height="111" rx="20"/><path d="M36 84h44m-44 28h44"/>`),
  slides: illustration(-6, `
    <path d="M0 77v89m-80 32L0 155l80 43" fill="none"/>
    <rect x="-190" y="-152" width="380" height="269" rx="16" fill="#fff"/>
    <rect x="-210" y="-181" width="420" height="44" rx="13"/>
    <path d="M-123 59v-73m86 73V-58m86 117v-98" stroke="#7750ef" stroke-width="36"/>
    <path d="M70 5 104 158l24-53 53 62 31-29-55-62 58-14Z" fill="#73e0be"/>`),
  search: illustration(-11, `
    <rect x="-155" y="-197" width="292" height="380" rx="22" fill="white"/>
    <path d="M-101-126H69M-101-63H-9M-101 0h71M-101 63h44" stroke-width="18"/>
    <path d="M126 94l68 97" stroke-width="55"/>
    <circle cx="70" cy="24" r="107" fill="#8be2ff" stroke-width="19"/>
    <path d="M22 14A55 55 0 0 1 76-31" stroke="white" stroke-width="17" fill="none"/>`),
  pieces: illustration(-11, `
    <rect x="-191" y="-155" width="235" height="136" rx="26" fill="white"/>
    <rect x="77" y="-155" width="115" height="136" rx="26" fill="#63ecc2"/>
    <rect x="-191" y="18" width="136" height="136" rx="26"/>
    <rect x="-23" y="18" width="215" height="136" rx="26" fill="#a488ff"/>
    <path d="M-140-87h126m130 0h38M-151 86h54m122 0h115" stroke-width="23"/>`),
  house: illustration(-7, `
    <path d="M-155-22 0-154 155-22V176h-310Z" fill="white"/>
    <path d="M-212-21 0-201 212-21l-31 39L0-130-181 18Z" fill="#fe846c"/>
    <path d="M-107 175V41h93v134Z"/><rect x="34" y="33" width="77" height="77" rx="9" fill="#9bccff"/>`),
  pyramid: illustration(0, `
    <path d="M-207 175h414l-40-72h-334Z" fill="#7448ef"/>
    <path d="M-167 103h334l-40-72h-254Z" fill="#a48afb"/>
    <path d="M-127 31h254l-40-72H-87Z" fill="#ff9377"/>
    <path d="M-87-41H87l-40-72h-94Z" fill="#ffd65b"/>
    <path d="M-47-113H47L0-198Z" fill="white"/>`),
  network: illustration(-11, `
    <path d="M-125-136 137-87 0 0l124 140-243-17L0 0-125-136Z" fill="none"/>
    <circle cx="-125" cy="-136" r="60" fill="white"/>
    <circle cx="137" cy="-87" r="52" fill="#a285ff"/>
    <circle cx="124" cy="140" r="56" fill="white"/>
    <circle cx="-119" cy="123" r="48" fill="#a285ff"/>
    <circle r="75"/><circle r="26" fill="white"/>`),
  calendar: illustration(-9, `
    <rect x="-183" y="-148" width="366" height="325" rx="38" fill="#fff"/>
    <path d="M-183-64v-46q0-38 38-38h290q38 0 38 38v46Z" fill="#ff926c"/>
    <path d="M-103-188v73M103-188v73" stroke-width="24"/>
    <path d="M-100 2h1m99 0h1m99 0h1m-201 92h1M0 94h1" stroke-width="34"/>
    <circle cx="107" cy="94" r="50" fill="#61e6be"/><path d="M87 94l14 14 28-32" fill="none"/>`),
  clipboard: illustration(8, `
    <rect x="-154" y="-193" width="308" height="393" rx="31" fill="#9876ff"/>
    <rect x="-123" y="-157" width="246" height="324" rx="6" fill="#fff"/>
    <rect x="-74" y="-210" width="148" height="72" rx="15"/>
    <path d="M-59-40h35v-35h48v35h35V8H24v35h-48V8h-35Z" fill="#6ce6c0"/>
    <path d="M-72 94H72m-144 38H5"/>`),
};
