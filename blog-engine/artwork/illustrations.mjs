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
};
