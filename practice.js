'use strict';
const book = {"music":{"57424":"M376 415C374 427 376 428 382 434C398 449 419 470 438 491C522 583 572 702 572 815C572 902 548 988 507 1048C492 1070 466 1098 455 1098C441 1098 410 1072 390 1050C316 968 292 843 292 739C292 681 299 616 306 575C308 563 309 561 297 551C233 498 164 437 112 373C43 287 0 194 0 87C0 -87 119 -252 364 -252C387 -252 413 -250 433 -246C444 -244 446 -243 448 -255C460 -322 475 -409 475 -456C475 -604 375 -622 316 -622C262 -622 236 -606 236 -593C236 -586 245 -583 268 -576C299 -567 335 -540 335 -482C335 -427 300 -380 239 -380C172 -380 132 -433 132 -495C132 -560 171 -658 322 -658C389 -658 519 -628 519 -458C519 -401 501 -306 490 -244C488 -232 489 -233 503 -227C604 -187 671 -102 671 11C671 139 577 252 430 252C404 252 404 252 401 270ZM470 943C503 943 530 916 530 861C530 792 497 728 419 650C403 634 379 611 356 591C349 585 345 586 343 599C339 625 337 659 337 691C337 847 409 943 470 943ZM361 262C364 243 364 244 346 238C258 208 201 129 201 44C201 -46 248 -110 316 -133C324 -136 336 -139 343 -139C351 -139 355 -134 355 -128C355 -121 347 -118 340 -115C298 -97 268 -54 268 -8C268 49 307 92 368 109C384 113 386 112 388 101L438 -197C440 -208 439 -208 424 -211C408 -214 388 -216 368 -216C193 -216 80 -119 80 20C80 79 90 158 173 252C233 319 279 356 326 394C336 402 338 401 340 390ZM430 103C428 115 429 118 441 117C522 110 589 42 589 -46C589 -109 551 -160 495 -188C483 -194 481 -194 479 -182Z","57442":"M252 262C78 262 0 135 0 39C0 -41 42 -110 123 -110C186 -110 229 -66 229 -4C229 60 182 100 133 100C106 100 96 93 83 93C70 93 67 101 67 111C67 151 127 224 229 224C335 224 381 120 381 -37C381 -140 359 -260 297 -356C237 -449 134 -534 10 -605C1 -610 -5 -615 -5 -623C-5 -629 -1 -635 8 -635C13 -635 19 -633 25 -630C158 -565 286 -489 392 -375C479 -281 531 -159 531 -28C531 146 425 262 252 262ZM629 180C598 180 574 156 574 125C574 94 598 70 629 70C660 70 684 94 684 125C684 156 660 180 629 180ZM630 -71C599 -71 576 -94 576 -125C576 -156 599 -179 630 -179C661 -179 684 -156 684 -125C684 -94 661 -71 630 -71Z","57508":"M97 -125C186 -125 295 -43 295 42C295 93 255 125 198 125C88 125 0 44 0 -42C0 -94 43 -125 97 -125Z","57920":"M238 -790C238 -790 264 -695 264 -617C264 -492 212 -374 149 -274C98 -195 56 -109 40 -13C37 3 29 9 19 9C8 9 0 6 0 -6V-245C66 -257 161 -393 197 -478C212 -512 221 -569 221 -628C221 -673 214 -720 197 -765C195 -771 194 -776 194 -780C194 -796 204 -805 210 -809C211 -810 213 -810 215 -810C222 -810 234 -804 238 -790Z","57921":"M240 760C254 718 261 668 261 623C261 564 236 480 221 446C184 362 134 281 0 236V1C0 -9 8 -14 16 -14C25 -14 38 -8 40 8C57 103 131 190 182 269C245 368 306 487 306 612C306 690 286 761 278 793C275 804 269 808 262 808C250 808 237 796 237 777C237 772 238 766 240 760Z","57952":"M12 -170C15 -174 18 -175 21 -175C24 -175 27 -173 27 -173C57 -156 81 -129 106 -112C195 -50 226 11 226 57C226 114 182 150 136 153C129 153 122 152 115 150C104 147 92 143 81 136C75 131 64 122 59 122C57 122 56 122 54 123C47 126 43 133 43 140C44 162 50 402 50 422C50 433 41 439 31 439C17 439 1 429 0 411C0 411 4 -160 12 -170ZM47 -81C47 -81 44 -21 44 19C44 35 45 47 46 51C50 63 76 85 90 93C99 98 108 100 116 100C126 100 135 96 141 89C151 78 157 61 157 42C157 24 152 3 140 -18C127 -42 98 -74 68 -93C64 -95 61 -96 58 -96C49 -96 47 -86 47 -81Z","57953":"M141 181C139 181 138 180 137 180C137 180 73 157 47 157C41 157 37 158 37 162V329C37 336 31 341 25 341H12C5 341 0 336 0 329V-186C0 -192 3 -195 8 -195C9 -195 11 -194 12 -194C12 -194 14 -194 15 -193C29 -187 85 -163 114 -163C124 -163 131 -166 131 -174V-323C131 -330 136 -335 143 -335H156C162 -335 168 -330 168 -323V179C168 184 164 187 160 187C159 187 157 187 156 186ZM37 39C37 53 98 79 122 79C128 79 131 78 131 74V-29C131 -47 74 -70 49 -70C42 -70 37 -68 37 -64Z","57954":"M237 118C244 121 249 129 249 135V206C249 211 246 214 242 214C240 214 239 214 237 213C237 213 217 205 212 204C205 204 198 209 198 217V339C198 345 192 350 184 350C174 350 168 345 168 339V209C167 199 164 186 155 180C143 173 109 159 92 155C83 155 80 167 80 175V295C80 301 73 306 66 306C56 306 50 301 50 295V160C50 146 44 136 38 133C32 130 12 122 12 122C5 120 0 112 0 106V35C0 29 3 26 8 26C9 26 11 27 12 27C12 27 27 33 34 37C35 37 36 38 37 38C44 38 50 28 50 20V-79C50 -90 45 -99 39 -102C33 -104 12 -113 12 -113C5 -115 0 -123 0 -129V-200C0 -206 3 -209 8 -209C9 -209 11 -208 12 -208C12 -208 26 -202 35 -199C36 -198 37 -198 38 -198C45 -198 50 -209 50 -214V-337C50 -343 56 -348 63 -348C73 -348 80 -343 80 -337V-198C80 -185 85 -178 90 -176L151 -151C152 -151 154 -150 155 -150C163 -150 168 -162 168 -168V-293C168 -299 174 -304 181 -304C192 -304 198 -299 198 -293V-151C198 -143 202 -131 209 -128C216 -125 237 -117 237 -117C244 -114 249 -106 249 -100V-29C249 -24 246 -21 242 -21C240 -21 239 -21 237 -22L211 -32C205 -32 198 -26 198 -14V79C198 86 203 105 211 108ZM168 -45C162 -65 115 -85 92 -85C86 -85 81 -83 80 -80C78 -76 77 -54 77 -30C77 1 78 36 80 44C82 61 128 82 153 82C160 82 166 80 168 76C170 71 172 46 172 19C172 -8 170 -36 168 -45Z"},"chant":{"#":"M0 10H94V0H0ZM0 178H94V168H0ZM0 346H94V336H0ZM0 514H94V504H0ZM0 89 37 150 84 89 47 30Z","%":"M0 257 37 318 84 257 47 198ZM0 10H94V0H0ZM0 178H94V168H0ZM0 346H94V336H0ZM0 514H94V504H0Z",",":"M23 238Q23 258 43 258Q64 258 64 238Q64 217 43 217Q23 217 23 238Z",".":"M23 406Q23 426 43 426Q64 426 64 406Q64 385 43 385Q23 385 23 406Z","4":"M74 10V125Q71 136 42 136Q13 136 0 125V209Q3 225 42 225Q81 225 84 209V178H96V168H84V10H94V0H84V-43H74V0H0V10ZM0 346H94V336H0ZM0 514H94V504H0Z","7":"M0 10H94V0H0ZM0 178H94V168H0ZM0 514H94V504H0ZM74 346V377Q71 388 42 388Q13 388 0 377V461Q3 477 42 477Q81 477 84 461V346H94V336H84V209H74V336H0V346Z","@":"M0 178H94V168H0ZM0 346H94V336H0ZM0 514H94V504H0ZM3 10 37 66 80 10H94V0H81L47 -54L4 0H0V10Z","B":"M7 514H168V504H8Q10 491 21.5 479.0Q33 467 46 467Q65 467 87 484V382Q72 369 55 369Q48 369 42 371Q0 387 0 422V598Q1 611 5 620Q15 644 42 651Q49 653 55 653Q73 653 84 640V541Q65 555 46 555Q32 555 19.0 542.0Q6 529 7 514ZM0 178H168V168H0ZM0 10H168V0H0ZM0 346H168V336H0Z","D":"M43 38Q11 38 8 39Q1 40 1 52V110Q1 119 8 120Q12 120 59 120Q70 120 74 130V227Q82 220 84 210V52Q84 40 79.5 39.0Q75 38 43 38Z","E":"M0 10H94V0H0ZM0 178H94V168H0ZM0 346H94V336H0ZM0 514H94V504H0ZM8 137Q14 151 45 151Q84 151 84 116V46Q82 46 73.0 56.5Q64 67 45 67Q26 67 18.0 61.5Q10 56 8 56Z","F":"M43 122Q11 122 8 123Q1 124 1 136V194Q1 203 8 204Q12 204 59 204Q70 204 74 214V311Q82 304 84 294V136Q84 124 79.5 123.0Q75 122 43 122Z","G":"M43 206Q11 206 8 207Q1 208 1 220V278Q1 287 8 288Q12 288 59 288Q70 288 74 298V395Q82 388 84 378V220Q84 208 79.5 207.0Q75 206 43 206Z","I":"M0 178H94V168H0ZM0 346H94V336H0ZM0 10H94V0H0ZM8 504H-2V514H8V557Q14 571 45 571Q84 571 84 536V514H94V504H84V466Q82 466 73.0 476.5Q64 487 45 487Q26 487 18.0 481.5Q10 476 8 476Z","M":"M23 110Q23 130 43 130Q64 130 64 110Q64 89 43 89Q23 89 23 110Z","N":"M23 -58Q23 -38 43 -38Q64 -38 64 -58Q64 -79 43 -79Q23 -79 23 -58Z","R":"M0 10H94V0H0ZM0 346H94V336H0ZM0 514H94V504H0ZM8 168H-2V178H8V221Q14 235 45 235Q84 235 84 200V178H94V168H84V130Q82 130 73.0 140.5Q64 151 45 151Q26 151 18.0 145.5Q10 140 8 140Z","S":"M43 -46Q11 -46 8 -45Q1 -44 1 -32V26Q1 35 8 36Q12 36 59 36Q70 36 74 46V143Q82 136 84 126V-32Q84 -44 79.5 -45.0Q75 -46 43 -46Z","T":"M0 10H94V0H0ZM0 178H94V168H0ZM0 346H94V336H0ZM0 514H94V504H0ZM8 305Q14 319 45 319Q84 319 84 284V214Q82 214 73.0 224.5Q64 235 45 235Q26 235 18.0 229.5Q10 224 8 224Z","Y":"M0 10H94V0H0ZM0 178H94V168H0ZM0 514H94V504H0ZM8 336H-2V346H8V389Q14 403 45 403Q84 403 84 368V346H94V336H84V298Q82 298 73.0 308.5Q64 319 45 319Q26 319 18.0 313.5Q10 308 8 308Z","[":"M36 514V593H51V514H94V504H51V425H36V504H0V514ZM0 10H94V0H0ZM0 178H94V168H0ZM0 346H94V336H0Z","\\":"M0 10H94V0H0ZM0 178H94V168H0ZM0 346H94V336H0ZM0 514Q1 550 0 646H8Q8 575 10 514H94V504H11Q15 426 19 421Q40 394 76 394Q80 394 76 405Q72 416 68 421Q56 435 33 445Q27 482 33 487Q36 489 55.5 477.0Q75 465 79.5 455.0Q84 445 83 408Q82 368 75 367Q40 362 13 385Q3 394 1 404V504H0Z","]":"M34 514H49V0H34ZM0 10H34V0H0ZM0 178H34V168H0ZM0 346H34V336H0ZM0 514H34V504H0ZM94 0ZM49 10H94V0H49ZM49 168ZM94 168ZM49 178H94V168H49ZM49 336ZM94 336ZM49 346H94V336H49ZM49 504ZM94 504ZM49 514H94V504H49Z","^":"M0 10H94V0H0ZM0 178H94V168H0ZM0 514H94V504H0ZM3 346 37 402 80 346H94V336H81L47 282L4 336H0V346Z","a":"M0 10H94V0H0ZM0 178H94V168H0ZM0 346H94V336H0ZM0 514H94V504H0ZM0 -42Q8 -24 42 -24Q76 -24 84 -42V-126Q81 -126 69.5 -121.0Q58 -116 42 -116Q26 -116 14.5 -121.0Q3 -126 0 -126Z","d":"M0 514H94V504H0ZM0 346H94V336H0ZM0 178H94V168H0ZM0 10H94V0H0ZM0 126Q8 144 42 144Q76 144 84 126V42Q81 42 69.5 47.0Q58 52 42 52Q26 52 14.5 47.0Q3 42 0 42Z","f":"M0 210Q8 228 42 228Q76 228 84 210V178H94V168H84V126Q81 126 69.5 131.0Q58 136 42 136Q26 136 14.5 131.0Q3 126 0 126ZM0 10H94V0H0ZM0 346H94V336H0ZM0 514H94V504H0Z","g":"M0 10H94V0H0ZM0 178H94V168H0ZM0 346H94V336H0ZM0 514H94V504H0ZM0 294Q8 312 42 312Q76 312 84 294V210Q81 210 69.5 215.0Q58 220 42 220Q26 220 14.5 215.0Q3 210 0 210Z","h":"M0 10H94V0H0ZM0 178H94V168H0ZM0 514H94V504H0ZM0 378Q8 396 42 396Q76 396 84 378V346H94V336H84V294Q81 294 69.5 299.0Q58 304 42 304Q26 304 14.5 299.0Q3 294 0 294Z","i":"M0 10H94V0H0ZM0 178H94V168H0ZM8 346H94V336H8V293H-2V461L0 545Q3 561 42 561Q81 561 84 545V514H94V504H84V461Q62 472 42 472Q23 472 8 461Z","j":"M0 514H94V504H0ZM0 346H94V336H0ZM0 178H94V168H0ZM0 10H94V0H0ZM0 462Q8 480 42 480Q76 480 84 462V378Q81 378 69.5 383.0Q58 388 42 388Q26 388 14.5 383.0Q3 378 0 378Z","m":"M23 70Q23 90 43 90Q64 90 64 70Q64 49 43 49Q23 49 23 70Z","s":"M0 178H94V168H0ZM0 346H94V336H0ZM0 514H94V504H0ZM0 42Q8 60 42 60Q76 60 84 42V10H94V0H84V-42Q81 -42 69.5 -37.0Q58 -32 42 -32Q26 -32 14.5 -37.0Q3 -42 0 -42Z","u":"M0 10H94V0H0ZM0 178H94V168H0ZM0 514H94V504H0ZM8 346H94V336H8V209H-2V377L0 461Q3 477 42 477Q81 477 84 461V377Q62 388 42 388Q23 388 8 377Z","y":"M0 10H94V0H0ZM0 514H94V504H0ZM0 10H94V0H0ZM0 514H94V504H0ZM8 178H94V168H8ZM8 178H94V168H8V125H-2V293L0 377Q3 393 42 393Q81 393 84 377V346H94V336H84V293Q62 304 42 304Q23 304 8 293Z","{":"M35 178V336H0V346H35V422H50V346H94V336H50V178H94V168H50V84H35V168H0V178ZM0 10H94V0H0ZM0 514H94V504H0Z","}":"M155 514H168V0H0V10H82V514H94V10H155ZM155 10ZM0 178H82V168H0ZM94 178H155V168H94ZM0 346H82V336H0ZM94 346H155V336H94ZM0 514H82V504H0ZM94 514H155V504H94Z","Å":"M0 458Q8 458 7.5 443.5Q7 429 14 429Q22 429 21.5 447.0Q21 465 28 465Q35 465 34.5 451.0Q34 437 42 437Q50 437 49.5 454.5Q49 472 56 472Q63 472 62.5 458.0Q62 444 70 444Q77 444 77 453Q77 455 76.0 461.0Q75 467 75 469Q75 478 82 478Q91 478 86 422Q85 413 83 406Q79 389 72 388Q65 387 63.0 396.5Q61 406 56 406Q51 406 51.0 394.5Q51 383 44 381Q37 379 35.0 388.5Q33 398 28 398Q23 398 22.5 386.0Q22 374 16 373Q0 369 0 401Q0 405 -3 439Q-4 458 0 458Z","Ø":"M74 378H84V125H74Z","Ü":"M50 -68V-135H34V-68Z","Þ":"M50 100V33H34V100Z","ß":"M50 145V78H34V145ZM50 145V78H34V145Z","à":"M50 268V201H34V268Z","ã":"M50 481V414H34V481ZM50 481V414H34V481Z","r11":"M1 10H95V0H1ZM1 178H95V168H1ZM1 514H95V504H1ZM9 336H-1V346H9V389Q15 403 46 403Q85 403 85 368V346H95V336H85V298Q83 298 74.0 308.5Q65 319 46 319Q27 319 19.0 313.5Q11 308 9 308Z","r24":"M0 10H94V0H0ZM0 178H94V168H0ZM0 346H94V336H0ZM0 514H94V504H0ZM0 630Q8 648 42 648Q76 648 84 630V546Q81 546 69.5 551.0Q58 556 42 556Q26 556 14.5 551.0Q3 546 0 546Z","r23":"M0 10H94V0H0ZM0 178H94V168H0ZM0 346H94V336H0ZM0 546Q8 564 42 564Q76 564 84 546V514H94V504H84V462Q81 462 69.5 467.0Q58 472 42 472Q26 472 14.5 467.0Q3 462 0 462Z","r21":"M1 10H95V0H1ZM1 178H95V168H1ZM9 346H95V336H9V293H-1V461L1 545Q4 561 43 561Q82 561 85 545V514H95V504H85V461Q63 472 43 472Q24 472 9 461Z","r31":"M1 10H95V0H1ZM1 514H95V504H1ZM1 10H95V0H1ZM1 514H95V504H1ZM9 178H95V168H9ZM9 178H95V168H9V125H-1V293L1 377Q4 393 43 393Q82 393 85 377V346H95V336H85V293Q63 304 43 304Q24 304 9 293Z","r35":"M50 313V246H34V313ZM50 313V246H34V313Z","r28":"M1 10H95V0H1ZM1 346H95V336H1ZM1 514H95V504H1ZM9 41H-1V209L1 293Q4 309 43 309Q82 309 85 293V209Q63 220 43 220Q24 220 9 209V178H95V168H9Z","r26":"M1 346H95V336H1ZM1 514H95V504H1ZM9 10H95V0H9V-43H-1V125L1 209Q4 225 43 225Q82 225 85 209V178H95V168H85V125Q63 136 43 136Q24 136 9 125Z","r7":"M43 290Q11 290 8 291Q1 292 1 304V362Q1 371 8 372Q12 372 59 372Q70 372 74 382V479Q82 472 84 462V304Q84 292 79.5 291.0Q75 290 43 290Z","r10":"M0 10H94V0H0ZM0 178H94V168H0ZM0 346H94V336H0ZM0 514H94V504H0ZM8 473Q14 487 45 487Q84 487 84 452V382Q82 382 73.0 392.5Q64 403 45 403Q26 403 18.0 397.5Q10 392 8 392Z","r4":"M23 574Q23 594 43 594Q64 594 64 574Q64 553 43 553Q23 553 23 574Z","r8":"M43 458Q11 458 8 459Q1 460 1 472V530Q1 539 8 540Q12 540 59 540Q70 540 74 550V647Q82 640 84 630V472Q84 460 79.5 459.0Q75 458 43 458Z","r9":"M0 10H94V0H0ZM0 178H94V168H0ZM0 346H94V336H0ZM0 514H94V504H0ZM8 641Q14 655 45 655Q84 655 84 620V550Q82 550 73.0 560.5Q64 571 45 571Q26 571 18.0 565.5Q10 560 8 560Z","r38":"M0 429H86V443H0Z","r45":"M0 10H94V0H0ZM0 514H94V504H0ZM74 178V293Q71 304 42 304Q13 304 0 293V377Q3 393 42 393Q81 393 84 377V346H96V336H84V178H94V168H84V125H74V168H0V178Z","r43":"M0 10H94V0H0ZM0 346H94V336H0ZM0 514H94V504H0ZM3 178 37 234 80 178H94V168H81L47 114L4 168H0V178Z","r49":"M74 630H84V377H74Z","r46":"M50 436V369H34V436Z","r47":"M0 597H86V611H0Z","r63":"M84 462V209H74V462Z"},"songs":[{"id":"rorate","title":"Rorate caeli","keyFifths":-1,"signature":"\\","sections":[{"title":"Roráte cæli","phrases":[{"label":"","groups":[{"text":"Ro","hyphen":true,"chars":[["f",0.0,0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"rá","hyphen":true,"chars":[["G",0.048,0],["r11",0.0,0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.073},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"te","hyphen":false,"chars":[["h",0.0,0],[".",5.039,0]],"width":5.087,"notes":[{"midi":69,"degree":5,"octave":4,"units":2,"mark":"","hx":2.025}]},{"text":"cæ","hyphen":true,"chars":[["ã",0.0,0],["r24",0.0,0]],"width":4.512,"notes":[{"midi":74,"degree":1,"octave":5,"units":1,"mark":"I","hx":2.025}]},{"text":"li","hyphen":false,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"dé","hyphen":true,"chars":[["r21",0.0,0],["j",3.985,0]],"width":8.017,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025},{"midi":70,"degree":6,"octave":4,"units":1,"mark":"","hx":6.01}]},{"text":"su","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"per,","hyphen":false,"chars":[["r31",0.0,0],["g",3.984,0],[",",9.024,0],[".",9.024,0]],"width":9.072,"notes":[{"midi":69,"degree":5,"octave":4,"units":2,"mark":"","hx":2.025},{"midi":67,"degree":4,"octave":4,"units":2,"mark":"","hx":6.009}]}],"bar":"{"},{"label":"","groups":[{"text":"et","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"nu","hyphen":true,"chars":[["r35",0.019,0],["j",0.0,0]],"width":4.512,"notes":[{"midi":70,"degree":6,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"bes","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"plu","hyphen":true,"chars":[["r28",0.0,0],["f",4.109,0]],"width":8.141,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":6.134}]},{"text":"ant","hyphen":false,"chars":[["d",0.0,0]],"width":4.512,"notes":[{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ju","hyphen":true,"chars":[["r26",0.0,0],["d",4.109,0]],"width":8.189,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":6.134}]},{"text":"stum.","hyphen":false,"chars":[["s",0.0,0],["m",5.002,0]],"width":5.05,"notes":[{"midi":62,"degree":1,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"}"}]},{"title":"Ne irascáris","phrases":[{"label":"","groups":[{"text":"Ne","hyphen":false,"chars":[["f",0.0,0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"i","hyphen":true,"chars":[["ß",0.015,0],["g",0.0,0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"ra","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"scá","hyphen":true,"chars":[["r31",0.0,0],["g",3.969,0]],"width":8.001,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":5.994}]},{"text":"ris","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"Dó","hyphen":true,"chars":[["r7",0.015,0],["r10",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.04},{"midi":70,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"mi","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ne,","hyphen":false,"chars":[["h",0.0,0],[".",5.002,0]],"width":5.05,"notes":[{"midi":69,"degree":5,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"["},{"label":"","groups":[{"text":"ne","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ul","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"tra","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"me","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"mí","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ne","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ris","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"in","hyphen":true,"chars":[["g",0.0,0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"i","hyphen":true,"chars":[["j",0.0,0]],"width":4.512,"notes":[{"midi":70,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"qui","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"tá","hyphen":true,"chars":[["r31",0.0,0],["g",4.114,0]],"width":8.146,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":6.139}]},{"text":"tis:","hyphen":false,"chars":[["f",0.0,0],[",",5.011,0]],"width":5.059,"notes":[{"midi":65,"degree":3,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"]"},{"label":"","groups":[{"text":"ec","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ce","hyphen":false,"chars":[["j",0.0,0]],"width":4.512,"notes":[{"midi":70,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"cí","hyphen":true,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"vi","hyphen":true,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"tas","hyphen":false,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"Sanc","hyphen":true,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"ti","hyphen":false,"chars":[["r23",0.0,0],["r4",5.021,0]],"width":5.069,"notes":[{"midi":72,"degree":0,"octave":5,"units":2,"mark":"","hx":2.025}]},{"text":"fac","hyphen":true,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"ta","hyphen":false,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"est","hyphen":false,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"de","hyphen":true,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"sér","hyphen":true,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"ta:","hyphen":false,"chars":[["r23",0.0,0],["r4",5.174,0]],"width":5.222,"notes":[{"midi":72,"degree":0,"octave":5,"units":2,"mark":"","hx":2.025}]}],"bar":"["},{"label":"","groups":[{"text":"Si","hyphen":true,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"on","hyphen":false,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"de","hyphen":true,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"sér","hyphen":true,"chars":[["r8",0.015,0],["r9",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.04},{"midi":74,"degree":1,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"ta","hyphen":false,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"fac","hyphen":true,"chars":[["r21",0.0,0],["j",4.114,0]],"width":8.146,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025},{"midi":70,"degree":6,"octave":4,"units":1,"mark":"","hx":6.139}]},{"text":"ta","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"est:","hyphen":false,"chars":[["h",0.0,0],[".",5.011,0]],"width":5.059,"notes":[{"midi":69,"degree":5,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"{"},{"label":"","groups":[{"text":"Je","hyphen":true,"chars":[["f",0.0,0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"rú","hyphen":true,"chars":[["G",0.029,0],["r11",0.0,0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.054},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"sa","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"lem","hyphen":false,"chars":[["h",0.0,0],[".",5.126,0]],"width":5.174,"notes":[{"midi":69,"degree":5,"octave":4,"units":2,"mark":"","hx":2.025}]},{"text":"de","hyphen":true,"chars":[["G",0.0,0],["r10",0.02,0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":70,"degree":6,"octave":4,"units":1,"mark":"","hx":2.045}]},{"text":"so","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"lá","hyphen":true,"chars":[["r31",0.0,0],["g",4.099,0]],"width":8.131,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":6.124}]},{"text":"ta","hyphen":false,"chars":[["f",0.0,0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"est:","hyphen":false,"chars":[["f",0.0,0],[",",5.05,0]],"width":5.098,"notes":[{"midi":65,"degree":3,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"]"},{"label":"","groups":[{"text":"do","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"mus","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"sanc","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ti","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"fi","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ca","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ti","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ó","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"nis","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"tu","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"æ","hyphen":false,"chars":[["à",0.048,0],["r38",0.0,0],["h",0.048,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"IH","hx":2.073}]},{"text":"et","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"gló","hyphen":true,"chars":[["à",0.0,0],["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"ri","hyphen":true,"chars":[["g",0.0,0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"æ","hyphen":false,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"tu","hyphen":true,"chars":[["r21",0.0,0],["j",4.109,0]],"width":8.141,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025},{"midi":70,"degree":6,"octave":4,"units":1,"mark":"","hx":6.134}]},{"text":"æ,","hyphen":false,"chars":[["h",0.0,0],[".",4.983,0]],"width":5.031,"notes":[{"midi":69,"degree":5,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"{"},{"label":"","groups":[{"text":"u","hyphen":true,"chars":[["f",0.0,0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"bi","hyphen":false,"chars":[["G",0.029,0],["r11",0.0,0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.054},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"lau","hyphen":true,"chars":[["à",0.0,0],["h",0.019,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"I","hx":2.044}]},{"text":"da","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"vé","hyphen":true,"chars":[["r7",0.015,0],["r10",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.04},{"midi":70,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"runt","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"te","hyphen":false,"chars":[["h",0.0,0],[".",5.107,0]],"width":5.155,"notes":[{"midi":69,"degree":5,"octave":4,"units":2,"mark":"","hx":2.025}]},{"text":"pa","hyphen":true,"chars":[["r28",0.0,0],["f",4.113,0]],"width":8.145,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":6.138}]},{"text":"tres","hyphen":false,"chars":[["d",0.0,0]],"width":4.512,"notes":[{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"no","hyphen":true,"chars":[["r26",0.0,0],["d",4.114,0]],"width":8.194,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":6.139}]},{"text":"stri.","hyphen":false,"chars":[["s",0.0,0],["m",5.002,0]],"width":5.05,"notes":[{"midi":62,"degree":1,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"}"}]},{"title":"Peccávimus","phrases":[{"label":"","groups":[{"text":"Pec","hyphen":true,"chars":[["f",0.0,0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"cá","hyphen":true,"chars":[["G",0.062,0],["r11",0.0,0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.087},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"vi","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"mus,","hyphen":false,"chars":[["h",0.0,0],[".",5.002,0]],"width":5.05,"notes":[{"midi":69,"degree":5,"octave":4,"units":2,"mark":"","hx":2.025}]},{"text":"et","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"fac","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ti","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"su","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"mus","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"tam","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"quam","hyphen":false,"chars":[["g",0.0,0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"im","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"mún","hyphen":true,"chars":[["r7",0.019,0],["r10",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.044},{"midi":70,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"dus","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"nos,","hyphen":false,"chars":[["h",0.0,0],[".",5.002,0]],"width":5.05,"notes":[{"midi":69,"degree":5,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"["},{"label":"","groups":[{"text":"et","hyphen":false,"chars":[["à",0.015,0],["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"ce","hyphen":true,"chars":[["g",0.0,0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"cí","hyphen":true,"chars":[["Þ",0.014,0],["f",0.0,0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"di","hyphen":true,"chars":[["d",0.0,0]],"width":4.512,"notes":[{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"mus","hyphen":false,"chars":[["s",0.0,0],["m",5.156,0]],"width":5.204,"notes":[{"midi":62,"degree":1,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"{"},{"label":"","groups":[{"text":"qua","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"si","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"fó","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"li","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"um","hyphen":false,"chars":[["ß",0.0,0],["g",0.02,0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"I","hx":2.045}]},{"text":"u","hyphen":true,"chars":[["j",0.0,0]],"width":4.512,"notes":[{"midi":70,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ni","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"vér","hyphen":true,"chars":[["r31",0.0,0],["g",4.099,0]],"width":8.131,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":6.124}]},{"text":"si:","hyphen":false,"chars":[["f",0.0,0],[",",4.983,0]],"width":5.031,"notes":[{"midi":65,"degree":3,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"]"},{"label":"","groups":[{"text":"et","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"in","hyphen":true,"chars":[["j",0.0,0]],"width":4.512,"notes":[{"midi":70,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"i","hyphen":true,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"qui","hyphen":true,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"tá","hyphen":true,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"tes","hyphen":false,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"no","hyphen":true,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"stræ","hyphen":false,"chars":[["r23",0.0,0],["r4",5.011,0]],"width":5.059,"notes":[{"midi":72,"degree":0,"octave":5,"units":2,"mark":"","hx":2.025}]},{"text":"qua","hyphen":true,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"si","hyphen":false,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"ven","hyphen":true,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"tus","hyphen":false,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"ab","hyphen":true,"chars":[["r24",0.0,0]],"width":4.512,"notes":[{"midi":74,"degree":1,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"stu","hyphen":true,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"lé","hyphen":true,"chars":[["r21",0.0,0],["j",3.965,0]],"width":7.997,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025},{"midi":70,"degree":6,"octave":4,"units":1,"mark":"","hx":5.99}]},{"text":"runt","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"nos:","hyphen":false,"chars":[["h",0.0,0],[".",5.145,0]],"width":5.193,"notes":[{"midi":69,"degree":5,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"{"},{"label":"","groups":[{"text":"ab","hyphen":true,"chars":[["f",0.0,0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"scon","hyphen":true,"chars":[["G",0.067,0],["r11",0.0,0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.092},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"dí","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"sti","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"fá","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ci","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"em","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"tu","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"am","hyphen":false,"chars":[["à",0.048,0],["r38",0.0,0],["h",0.048,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"IH","hx":2.073}]},{"text":"a","hyphen":false,"chars":[["f",0.0,0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"no","hyphen":true,"chars":[["g",0.0,0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"bis,","hyphen":false,"chars":[["r26",0.0,0],["d",4.102,0],["m",9.119,0],[",",9.119,0]],"width":9.167,"notes":[{"midi":65,"degree":3,"octave":4,"units":2,"mark":"","hx":2.025},{"midi":64,"degree":2,"octave":4,"units":2,"mark":"","hx":6.127}]}],"bar":"]"},{"label":"","groups":[{"text":"et","hyphen":false,"chars":[["f",0.0,0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"al","hyphen":true,"chars":[["G",0.049,0],["r11",0.0,0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.074},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"li","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"sí","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"sti","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"nos","hyphen":false,"chars":[["à",0.048,0],["r38",0.0,0],["h",0.048,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"IH","hx":2.073}]},{"text":"in","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ma","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"nu","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"in","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"i","hyphen":true,"chars":[["r7",0.015,0],["r10",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.04},{"midi":70,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"qui","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"tá","hyphen":true,"chars":[["r45",0.0,0],["%",5.491,0],["Þ",9.557,0],["r43",9.542,0]],"width":13.574,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":7.516},{"midi":65,"degree":3,"octave":4,"units":1,"mark":"I","hx":11.567}]},{"text":"tis","hyphen":false,"chars":[["d",0.0,0]],"width":4.512,"notes":[{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"no","hyphen":true,"chars":[["r26",0.0,0],["d",4.114,0]],"width":8.194,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":6.139}]},{"text":"stræ.","hyphen":false,"chars":[["s",0.0,0],["m",5.012,0]],"width":5.06,"notes":[{"midi":62,"degree":1,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"}"}]},{"title":"Vide Domine","phrases":[{"label":"","groups":[{"text":"Vi","hyphen":true,"chars":[["f",0.0,0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"de","hyphen":false,"chars":[["G",0.063,0],["r11",0.0,0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.088},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"Do","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"mi","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ne","hyphen":false,"chars":[["h",0.0,0],[".",5.155,0]],"width":5.203,"notes":[{"midi":69,"degree":5,"octave":4,"units":2,"mark":"","hx":2.025}]},{"text":"af","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"flic","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ti","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ó","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"nem","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"pó","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"pu","hyphen":true,"chars":[["g",0.0,0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"li","hyphen":false,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"tu","hyphen":true,"chars":[["r21",0.0,0],["j",4.109,0]],"width":8.141,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025},{"midi":70,"degree":6,"octave":4,"units":1,"mark":"","hx":6.134}]},{"text":"i,","hyphen":false,"chars":[["h",0.0,0],[".",5.002,0]],"width":5.05,"notes":[{"midi":69,"degree":5,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"{"},{"label":"","groups":[{"text":"et","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"mit","hyphen":true,"chars":[["r7",0.0,0],["r49",0.0,0],["r9",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":74,"degree":1,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"te","hyphen":false,"chars":[["r46",0.048,0],["r47",0.0,0],["r23",0.048,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"IH","hx":2.073}]},{"text":"quem","hyphen":false,"chars":[["j",0.0,0]],"width":4.512,"notes":[{"midi":70,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"mis","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"sú","hyphen":true,"chars":[["r31",0.0,0],["g",4.113,0]],"width":8.145,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":6.138}]},{"text":"rus","hyphen":false,"chars":[["f",0.0,0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"es:","hyphen":false,"chars":[["f",0.0,0],[",",5.011,0]],"width":5.059,"notes":[{"midi":65,"degree":3,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"]"},{"label":"","groups":[{"text":"e","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"mít","hyphen":true,"chars":[["j",0.0,0]],"width":4.512,"notes":[{"midi":70,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"te","hyphen":false,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"A","hyphen":true,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"gnum","hyphen":false,"chars":[["r23",0.0,0],["r4",5.03,0]],"width":5.078,"notes":[{"midi":72,"degree":0,"octave":5,"units":2,"mark":"","hx":2.025}]},{"text":"do","hyphen":true,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"mi","hyphen":true,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"na","hyphen":true,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"tó","hyphen":true,"chars":[["r8",0.005,0],["r9",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.03},{"midi":74,"degree":1,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"rem","hyphen":false,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"ter","hyphen":true,"chars":[["r21",0.0,0],["j",4.123,0]],"width":8.155,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025},{"midi":70,"degree":6,"octave":4,"units":1,"mark":"","hx":6.148}]},{"text":"ræ,","hyphen":false,"chars":[["h",0.0,0],[".",4.886,0]],"width":4.934,"notes":[{"midi":69,"degree":5,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"{"},{"label":"","groups":[{"text":"de","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"Pe","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"tra","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"de","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"sér","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ti","hyphen":false,"chars":[["à",0.048,0],["r38",0.0,0],["h",0.048,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"IH","hx":2.073}]},{"text":"ad","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"mon","hyphen":true,"chars":[["à",0.0,0],["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"tem","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"fí","hyphen":true,"chars":[["G",0.005,0],["r10",0.0,0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.03},{"midi":70,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"li","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"æ","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"Si","hyphen":true,"chars":[["r31",0.0,0],["g",3.979,0]],"width":8.011,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":6.004}]},{"text":"on:","hyphen":false,"chars":[["f",0.0,0],[",",5.03,0]],"width":5.078,"notes":[{"midi":65,"degree":3,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"]"},{"label":"","groups":[{"text":"ut","hyphen":false,"chars":[["f",0.0,0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"áu","hyphen":true,"chars":[["G",0.067,0],["r11",0.0,0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.092},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"fe","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"rat","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ip","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"se","hyphen":false,"chars":[["à",0.048,0],["r38",0.0,0],["h",0.048,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"IH","hx":2.073}]},{"text":"ju","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"gum","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"cap","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ti","hyphen":true,"chars":[["r7",0.0,0],["r10",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":70,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"vi","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"tá","hyphen":true,"chars":[["r45",0.0,0],["%",5.496,0],["Þ",9.437,0],["r43",9.437,0]],"width":13.469,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":7.521},{"midi":65,"degree":3,"octave":4,"units":1,"mark":"I","hx":11.462}]},{"text":"tis","hyphen":false,"chars":[["d",0.0,0]],"width":4.512,"notes":[{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"no","hyphen":true,"chars":[["r26",0.0,0],["d",4.109,0]],"width":8.189,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":6.134}]},{"text":"stræ.","hyphen":false,"chars":[["s",0.0,0],["m",5.002,0]],"width":5.05,"notes":[{"midi":62,"degree":1,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"}"}]},{"title":"Consolámini","phrases":[{"label":"","groups":[{"text":"Con","hyphen":true,"chars":[["f",0.0,0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"so","hyphen":true,"chars":[["g",0.0,0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"lá","hyphen":true,"chars":[["à",0.015,0],["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"mi","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ni,","hyphen":false,"chars":[["h",0.0,0],[".",5.155,0]],"width":5.203,"notes":[{"midi":69,"degree":5,"octave":4,"units":2,"mark":"","hx":2.025}]},{"text":"con","hyphen":true,"chars":[["f",0.0,0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"so","hyphen":true,"chars":[["g",0.0,0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"lá","hyphen":true,"chars":[["à",0.0,0],["h",0.047,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"I","hx":2.072}]},{"text":"mi","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ni,","hyphen":false,"chars":[["h",0.0,0],[".",5.146,0]],"width":5.194,"notes":[{"midi":69,"degree":5,"octave":4,"units":2,"mark":"","hx":2.025}]},{"text":"pó","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"pu","hyphen":true,"chars":[["g",0.0,0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"le","hyphen":false,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"me","hyphen":true,"chars":[["r21",0.0,0],["j",4.109,0]],"width":8.141,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025},{"midi":70,"degree":6,"octave":4,"units":1,"mark":"","hx":6.134}]},{"text":"us:","hyphen":false,"chars":[["h",0.0,0],[".",5.451,0]],"width":5.499,"notes":[{"midi":69,"degree":5,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"{"},{"label":"","groups":[{"text":"ci","hyphen":true,"chars":[["à",0.0,0],["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"to","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"vé","hyphen":true,"chars":[["ã",0.015,0],["r24",0.0,0]],"width":4.512,"notes":[{"midi":74,"degree":1,"octave":5,"units":1,"mark":"I","hx":2.025}]},{"text":"ni","hyphen":true,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"et","hyphen":false,"chars":[["r23",0.0,0],["r4",5.011,0]],"width":5.059,"notes":[{"midi":72,"degree":0,"octave":5,"units":2,"mark":"","hx":2.025}]},{"text":"sa","hyphen":true,"chars":[["j",0.0,0]],"width":4.512,"notes":[{"midi":70,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"lus","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"tu","hyphen":true,"chars":[["r31",0.0,0],["g",4.114,0]],"width":8.146,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":6.139}]},{"text":"a:","hyphen":false,"chars":[["f",0.0,0],[",",5.012,0]],"width":5.06,"notes":[{"midi":65,"degree":3,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"]"},{"label":"","groups":[{"text":"qua","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"re","hyphen":false,"chars":[["j",0.0,0]],"width":4.512,"notes":[{"midi":70,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"mæ","hyphen":true,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"ró","hyphen":true,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"re","hyphen":false,"chars":[["r8",0.005,0],["r9",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.03},{"midi":74,"degree":1,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"con","hyphen":true,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"sú","hyphen":true,"chars":[["r21",0.0,0],["j",3.98,0]],"width":8.012,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025},{"midi":70,"degree":6,"octave":4,"units":1,"mark":"","hx":6.005}]},{"text":"me","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ris,","hyphen":false,"chars":[["h",0.0,0],[".",5.031,0]],"width":5.079,"notes":[{"midi":69,"degree":5,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"{"},{"label":"","groups":[{"text":"qui","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"a","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"in","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"no","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"vá","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"vit","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"te","hyphen":false,"chars":[["r28",0.0,0],["f",4.114,0]],"width":8.146,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":6.139}]},{"text":"do","hyphen":true,"chars":[["F",0.029,0],["r63",0.014,0],["r10",0.0,0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.054},{"midi":70,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"lor?","hyphen":false,"chars":[["h",0.0,0],[".",5.016,0]],"width":5.064,"notes":[{"midi":69,"degree":5,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"]"},{"label":"","groups":[{"text":"Sal","hyphen":true,"chars":[["r24",0.0,0]],"width":4.512,"notes":[{"midi":74,"degree":1,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"vá","hyphen":true,"chars":[["r21",0.0,0],["j",4.109,0]],"width":8.141,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025},{"midi":70,"degree":6,"octave":4,"units":1,"mark":"","hx":6.134}]},{"text":"bo","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"te,","hyphen":false,"chars":[["à",0.049,0],["r38",0.0,0],["h",0.049,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"IH","hx":2.074}]}],"bar":"["},{"label":"","groups":[{"text":"no","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"li","hyphen":false,"chars":[["ß",0.005,0],["g",0.0,0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"ti","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"mé","hyphen":true,"chars":[["F",0.005,0],["T",0.0,0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.03},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"re,","hyphen":false,"chars":[["r26",0.0,0],["d",4.124,0],["m",9.154,0],[",",9.149,0]],"width":9.202,"notes":[{"midi":65,"degree":3,"octave":4,"units":2,"mark":"","hx":2.025},{"midi":64,"degree":2,"octave":4,"units":2,"mark":"","hx":6.149}]}],"bar":"]"},{"label":"","groups":[{"text":"e","hyphen":true,"chars":[["f",0.0,0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"go","hyphen":false,"chars":[["G",0.048,0],["r11",0.0,0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.073},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"e","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"nim","hyphen":false,"chars":[["à",0.048,0],["r38",0.0,0],["h",0.048,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"IH","hx":2.073}]},{"text":"sum","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"Dó","hyphen":true,"chars":[["ã",0.007,0],["r24",0.0,0]],"width":4.512,"notes":[{"midi":74,"degree":1,"octave":5,"units":1,"mark":"I","hx":2.025}]},{"text":"mi","hyphen":true,"chars":[["r23",0.0,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025}]},{"text":"nus","hyphen":false,"chars":[["r46",0.0,0],["r23",0.005,0]],"width":4.512,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"I","hx":2.03}]},{"text":"De","hyphen":true,"chars":[["j",0.0,0]],"width":4.512,"notes":[{"midi":70,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"us","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"tu","hyphen":true,"chars":[["r31",0.0,0],["g",4.084,0]],"width":8.116,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":6.109}]},{"text":"us,","hyphen":false,"chars":[["f",0.0,0],[",",5.05,0]],"width":5.098,"notes":[{"midi":65,"degree":3,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"{"},{"label":"","groups":[{"text":"Sanc","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"tus","hyphen":false,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"Is","hyphen":true,"chars":[["r7",0.005,0],["r10",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.03},{"midi":70,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ra","hyphen":true,"chars":[["h",0.0,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"el,","hyphen":false,"chars":[["à",0.048,0],["r38",0.0,0],["h",0.048,0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"IH","hx":2.073}]},{"text":"Red","hyphen":true,"chars":[["g",0.0,0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"émp","hyphen":true,"chars":[["r28",0.0,0],["f",4.109,0]],"width":8.141,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":6.134}]},{"text":"tor","hyphen":false,"chars":[["d",0.0,0]],"width":4.512,"notes":[{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"tu","hyphen":true,"chars":[["r26",0.0,0],["d",4.108,0]],"width":8.188,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":6.133}]},{"text":"us.","hyphen":false,"chars":[["s",0.0,0],["m",5.021,0]],"width":5.069,"notes":[{"midi":62,"degree":1,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"}"}]}],"order":[{"section":0,"label":"对经 · 起唱"},{"section":0,"label":"对经 · 重唱"},{"section":1,"label":"第 1 节 · Ne irascáris"},{"section":0,"label":"对经 · 第 1 节后"},{"section":2,"label":"第 2 节 · Peccávimus"},{"section":0,"label":"对经 · 第 2 节后"},{"section":3,"label":"第 3 节 · Vide Domine"},{"section":0,"label":"对经 · 第 3 节后"},{"section":4,"label":"第 4 节 · Consolámini"},{"section":0,"label":"对经 · 第 4 节后"}],"guide":"谱首的降号适用于全曲的 si（B♭）。对经开头唱两遍，之后每节经文结束时再唱一遍。在「自由延长」里可以设置横线音的总拍数。选择「随乐句」时，句中略延长，分句处稍长。短竖线标记节奏分组的起点。","credit":"曲谱取自所附《Rorate caeli》PDF，底本为 The Parish Book of Chant（CMAA，2012）。","inkGlyphs":{"%":"M0 257 37 318 84 257 47 198Z","B":"M7 514H168V504H8Q10 491 21.5 479.0Q33 467 46 467Q65 467 87 484V382Q72 369 55 369Q48 369 42 371Q0 387 0 422V598Q1 611 5 620Q15 644 42 651Q49 653 55 653Q73 653 84 640V541Q65 555 46 555Q32 555 19.0 542.0Q6 529 7 514Z","T":"M8 305Q14 319 45 319Q84 319 84 284V214Q82 214 73.0 224.5Q64 235 45 235Q26 235 18.0 229.5Q10 224 8 224Z","[":"M36 514V593H51V514H94V504H51V425H36V504H0V514Z","\\":"M0 514Q1 550 0 646H8Q8 575 10 514H94V504H11Q15 426 19 421Q40 394 76 394Q80 394 76 405Q72 416 68 421Q56 435 33 445Q27 482 33 487Q36 489 55.5 477.0Q75 465 79.5 455.0Q84 445 83 408Q82 368 75 367Q40 362 13 385Q3 394 1 404V504H0Z","]":"M34 514H49V0H34ZM94 0ZM49 168ZM94 168ZM49 336ZM94 336ZM49 504ZM94 504Z","d":"M0 126Q8 144 42 144Q76 144 84 126V42Q81 42 69.5 47.0Q58 52 42 52Q26 52 14.5 47.0Q3 42 0 42Z","f":"M0 210Q8 228 42 228Q76 228 84 210V178H94V168H84V126Q81 126 69.5 131.0Q58 136 42 136Q26 136 14.5 131.0Q3 126 0 126Z","g":"M0 294Q8 312 42 312Q76 312 84 294V210Q81 210 69.5 215.0Q58 220 42 220Q26 220 14.5 215.0Q3 210 0 210Z","h":"M0 378Q8 396 42 396Q76 396 84 378V346H94V336H84V294Q81 294 69.5 299.0Q58 304 42 304Q26 304 14.5 299.0Q3 294 0 294Z","j":"M0 462Q8 480 42 480Q76 480 84 462V378Q81 378 69.5 383.0Q58 388 42 388Q26 388 14.5 383.0Q3 378 0 378Z","r10":"M8 473Q14 487 45 487Q84 487 84 452V382Q82 382 73.0 392.5Q64 403 45 403Q26 403 18.0 397.5Q10 392 8 392Z","r11":"M9 336H-1V346H9V389Q15 403 46 403Q85 403 85 368V346H95V336H85V298Q83 298 74.0 308.5Q65 319 46 319Q27 319 19.0 313.5Q11 308 9 308Z","r21":"M9 346H95V336H9V293H-1V461L1 545Q4 561 43 561Q82 561 85 545V514H95V504H85V461Q63 472 43 472Q24 472 9 461Z","r23":"M0 546Q8 564 42 564Q76 564 84 546V514H94V504H84V462Q81 462 69.5 467.0Q58 472 42 472Q26 472 14.5 467.0Q3 462 0 462Z","r24":"M0 630Q8 648 42 648Q76 648 84 630V546Q81 546 69.5 551.0Q58 556 42 556Q26 556 14.5 551.0Q3 546 0 546Z","r26":"M9 10H95V0H9V-43H-1V125L1 209Q4 225 43 225Q82 225 85 209V178H95V168H85V125Q63 136 43 136Q24 136 9 125Z","r28":"M9 41H-1V209L1 293Q4 309 43 309Q82 309 85 293V209Q63 220 43 220Q24 220 9 209V178H95V168H9Z","r31":"M9 178H95V168H9V125H-1V293L1 377Q4 393 43 393Q82 393 85 377V346H95V336H85V293Q63 304 43 304Q24 304 9 293Z","r43":"M3 178 37 234 80 178H94V168H81L47 114L4 168H0V178Z","r45":"M74 178V293Q71 304 42 304Q13 304 0 293V377Q3 393 42 393Q81 393 84 377V346H96V336H84V178H94V168H84V125H74V168H0V178Z","r9":"M8 641Q14 655 45 655Q84 655 84 620V550Q82 550 73.0 560.5Q64 571 45 571Q26 571 18.0 565.5Q10 560 8 560Z","s":"M0 42Q8 60 42 60Q76 60 84 42V10H94V0H84V-42Q81 -42 69.5 -37.0Q58 -32 42 -32Q26 -32 14.5 -37.0Q3 -42 0 -42Z","{":"M35 178V336H0V346H35V422H50V346H94V336H50V178H94V168H50V84H35V168H0V178Z","}":"M155 514H168V0H0V10H82V514H94V10H155ZM155 10Z"}},{"id":"sacris","title":"Sacris solemniis","sections":[{"title":"Sacris solemniis","phrases":[{"label":"A","groups":[{"text":"Sa","hyphen":true,"chars":[["S",0.0,0.0],["Ø",0.12,0.0],["ã",0.12,0.96],["Y",0.072,0.0],["7",4.2,0.0]],"width":8.712,"notes":[{"midi":62,"degree":1,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"S","hx":2.097},{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":6.225}]},{"text":"cris","hyphen":false,"chars":[["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"so","hyphen":true,"chars":[["y",0.0,0.0],["g",4.128,0.0]],"width":8.64,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":6.153}]},{"text":"lém","hyphen":true,"chars":[["h",0.0,0.0],["Å",4.032,0.0],["I",4.032,0.0]],"width":8.544,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"Q","hx":2.025},{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":6.057},{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":6.057}]},{"text":"ni","hyphen":true,"chars":[["7",0.0,0.0],["^",5.52,0.0],["%",9.6,0.0]],"width":14.112,"notes":[{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":7.545},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":11.625}]},{"text":"is","hyphen":false,"chars":[["h",0.0,0.0],[".",5.04,0.0]],"width":8.112,"notes":[{"midi":69,"degree":5,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"["},{"label":"B","groups":[{"text":"junc","hyphen":true,"chars":[["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ta","hyphen":false,"chars":[["Þ",0.0,0.0],["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"sint","hyphen":false,"chars":[["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"gáu","hyphen":true,"chars":[["ß",0.0,0.0],["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"di","hyphen":true,"chars":[["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"a,","hyphen":false,"chars":[["d",0.0,0.0],["m",5.16,0.0]],"width":8.232,"notes":[{"midi":64,"degree":2,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"{"},{"label":"C","groups":[{"text":"Et","hyphen":false,"chars":[["Þ",0.0,0.0],["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"ex","hyphen":false,"chars":[["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"præ","hyphen":true,"chars":[["f",0.0,0.0],["G",4.08,0.0],["Y",4.032,0.0]],"width":8.544,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":6.105},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":6.057}]},{"text":"cór","hyphen":true,"chars":[["Þ",0.0,0.0],["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"di","hyphen":true,"chars":[["d",0.0,0.0]],"width":4.512,"notes":[{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"is","hyphen":false,"chars":[["s",0.0,0.0],["m",5.04,0.0]],"width":8.112,"notes":[{"midi":62,"degree":1,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"["},{"label":"D","groups":[{"text":"so","hyphen":true,"chars":[["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"nent","hyphen":false,"chars":[["Ü",0.0,0.0],["s",0.0,0.0]],"width":4.512,"notes":[{"midi":62,"degree":1,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"præ","hyphen":true,"chars":[["a",0.0,0.0]],"width":4.512,"notes":[{"midi":60,"degree":0,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"có","hyphen":true,"chars":[["D",0.048,0.0],["R",0.0,0.0]],"width":4.512,"notes":[{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":2.073},{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ni","hyphen":true,"chars":[["s",0.0,0.0]],"width":4.512,"notes":[{"midi":62,"degree":1,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"a:","hyphen":false,"chars":[["s",0.0,0.0],["m",5.04,0.0]],"width":8.112,"notes":[{"midi":62,"degree":1,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"]"},{"label":"E","groups":[{"text":"Re","hyphen":true,"chars":[["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"cé","hyphen":true,"chars":[["j",0.0,0.0]],"width":4.512,"notes":[{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"dant","hyphen":false,"chars":[["i",0.0,0.0],["j",4.128,0.0]],"width":8.64,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025},{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":6.153}]},{"text":"vé","hyphen":true,"chars":[["ß",0.0,0.0],["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"te","hyphen":true,"chars":[["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ra,","hyphen":false,"chars":[["g",0.0,0.0],[",",5.04,0.0]],"width":8.112,"notes":[{"midi":67,"degree":4,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"["},{"label":"F","groups":[{"text":"no","hyphen":true,"chars":[["u",0.0,0.0],["h",4.128,0.0]],"width":8.64,"notes":[{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":6.153}]},{"text":"va","hyphen":false,"chars":[["j",0.0,0.0]],"width":4.512,"notes":[{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"sint","hyphen":false,"chars":[["i",0.0,0.0],["j",4.128,0.0]],"width":8.64,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025},{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":6.153}]},{"text":"óm","hyphen":true,"chars":[["à",0.0,0.0],["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"ni","hyphen":true,"chars":[["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"a,","hyphen":false,"chars":[["h",0.0,0.0],[".",5.16,0.0]],"width":8.232,"notes":[{"midi":69,"degree":5,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"{"},{"label":"G","groups":[{"text":"Cor","hyphen":true,"chars":[["\\",0.0,0.0],["S",8.16,0.0],["Ø",8.16,0.0],["ã",8.16,0.96],["Y",8.232,0.0],["7",12.36,0.0]],"width":16.872,"notes":[{"midi":62,"degree":1,"octave":4,"units":1,"mark":"","hx":10.185},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"S","hx":10.257},{"midi":70,"degree":6,"octave":4,"units":1,"mark":"","hx":14.385}]},{"text":"da,","hyphen":false,"chars":[["à",0.0,0.0],["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"vo","hyphen":true,"chars":[["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ces","hyphen":false,"chars":[["4",0.0,0.0],["#",5.52,0.0],["Ü",9.6,0.0],["@",9.6,0.0]],"width":14.112,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":7.545},{"midi":62,"degree":1,"octave":4,"units":1,"mark":"I","hx":11.625}]},{"text":"et","hyphen":false,"chars":[["d",0.0,0.0]],"width":4.512,"notes":[{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ó","hyphen":true,"chars":[["F",0.0,0.0],["T",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"pe","hyphen":true,"chars":[["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ra.","hyphen":false,"chars":[["d",0.0,0.0],["m",5.04,0.0]],"width":8.112,"notes":[{"midi":64,"degree":2,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"}"}]},{"title":"Noctis recolitur","phrases":[{"label":"A","groups":[{"text":"No","hyphen":true,"chars":[["S",0.0,0.0],["Ø",0.12,0.0],["ã",0.12,0.96],["Y",0.072,0.0],["7",4.2,0.0]],"width":8.712,"notes":[{"midi":62,"degree":1,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"S","hx":2.097},{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":6.225}]},{"text":"ctis","hyphen":false,"chars":[["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"re","hyphen":true,"chars":[["y",0.0,0.0],["g",4.128,0.0]],"width":8.64,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":6.153}]},{"text":"có","hyphen":true,"chars":[["h",0.0,0.0],["Å",4.032,0.0],["I",4.032,0.0]],"width":8.544,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"Q","hx":2.025},{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":6.057},{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":6.057}]},{"text":"li","hyphen":true,"chars":[["7",0.0,0.0],["^",5.52,0.0],["%",9.6,0.0]],"width":14.112,"notes":[{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":7.545},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":11.625}]},{"text":"tur","hyphen":false,"chars":[["h",0.0,0.0],[".",5.16,0.0]],"width":8.232,"notes":[{"midi":69,"degree":5,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"["},{"label":"B","groups":[{"text":"cœ","hyphen":true,"chars":[["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"na","hyphen":false,"chars":[["Þ",0.0,0.0],["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"no","hyphen":true,"chars":[["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"vís","hyphen":true,"chars":[["ß",0.0,0.0],["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"si","hyphen":true,"chars":[["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ma,","hyphen":false,"chars":[["d",0.0,0.0],["m",5.16,0.0]],"width":8.232,"notes":[{"midi":64,"degree":2,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"{"},{"label":"C","groups":[{"text":"Qua","hyphen":false,"chars":[["Þ",0.0,0.0],["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"Chri","hyphen":true,"chars":[["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"stus","hyphen":false,"chars":[["f",0.0,0.0],["G",4.08,0.0],["Y",4.032,0.0]],"width":8.544,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":6.105},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":6.057}]},{"text":"cré","hyphen":true,"chars":[["Þ",0.0,0.0],["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"di","hyphen":true,"chars":[["d",0.0,0.0]],"width":4.512,"notes":[{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"tur","hyphen":false,"chars":[["s",0.0,0.0],["m",5.04,0.0]],"width":8.112,"notes":[{"midi":62,"degree":1,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"["},{"label":"D","groups":[{"text":"a","hyphen":true,"chars":[["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"gnum","hyphen":false,"chars":[["Ü",0.0,0.0],["s",0.0,0.0]],"width":4.512,"notes":[{"midi":62,"degree":1,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"et","hyphen":false,"chars":[["a",0.0,0.0]],"width":4.512,"notes":[{"midi":60,"degree":0,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"á","hyphen":true,"chars":[["D",0.0,0.0],["R",0.072,0.0]],"width":4.584,"notes":[{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.097}]},{"text":"zy","hyphen":true,"chars":[["s",0.0,0.0]],"width":4.512,"notes":[{"midi":62,"degree":1,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ma","hyphen":false,"chars":[["s",0.0,0.0],["m",5.04,0.0]],"width":8.112,"notes":[{"midi":62,"degree":1,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"]"},{"label":"E","groups":[{"text":"De","hyphen":true,"chars":[["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"dís","hyphen":true,"chars":[["j",0.0,0.0]],"width":4.512,"notes":[{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"se","hyphen":false,"chars":[["i",0.0,0.0],["j",4.128,0.0]],"width":8.64,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025},{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":6.153}]},{"text":"frá","hyphen":true,"chars":[["ß",0.0,0.0],["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"tri","hyphen":true,"chars":[["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"bus,","hyphen":false,"chars":[["g",0.0,0.0],[",",5.04,0.0]],"width":8.112,"notes":[{"midi":67,"degree":4,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"["},{"label":"F","groups":[{"text":"ju","hyphen":true,"chars":[["u",0.0,0.0],["h",4.128,0.0]],"width":8.64,"notes":[{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":6.153}]},{"text":"xta","hyphen":false,"chars":[["j",0.0,0.0]],"width":4.512,"notes":[{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"le","hyphen":true,"chars":[["i",0.0,0.0],["j",4.128,0.0]],"width":8.64,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025},{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":6.153}]},{"text":"gí","hyphen":true,"chars":[["à",0.0,0.0],["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"ti","hyphen":true,"chars":[["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ma","hyphen":false,"chars":[["h",0.0,0.0],[".",5.16,0.0]],"width":8.232,"notes":[{"midi":69,"degree":5,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"{"},{"label":"G","groups":[{"text":"Pri","hyphen":true,"chars":[["\\",0.0,0.0],["S",8.16,0.0],["Ø",8.16,0.0],["ã",8.28,0.96],["Y",8.232,0.0],["7",12.36,0.0]],"width":16.872,"notes":[{"midi":62,"degree":1,"octave":4,"units":1,"mark":"","hx":10.185},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"S","hx":10.257},{"midi":70,"degree":6,"octave":4,"units":1,"mark":"","hx":14.385}]},{"text":"scis","hyphen":false,"chars":[["à",0.0,0.0],["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"in","hyphen":true,"chars":[["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"dúl","hyphen":true,"chars":[["4",0.0,0.0],["#",5.52,0.0],["Ü",9.6,0.0],["@",9.6,0.0]],"width":14.112,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":7.545},{"midi":62,"degree":1,"octave":4,"units":1,"mark":"I","hx":11.625}]},{"text":"ta","hyphen":false,"chars":[["d",0.0,0.0]],"width":4.512,"notes":[{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"pá","hyphen":true,"chars":[["F",0.0,0.0],["T",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"tri","hyphen":true,"chars":[["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"bus.","hyphen":false,"chars":[["d",0.0,0.0],["m",5.16,0.0]],"width":8.232,"notes":[{"midi":64,"degree":2,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"}"}]},{"title":"Post agnum typicum","phrases":[{"label":"A","groups":[{"text":"Post","hyphen":false,"chars":[["S",0.048,0.0],["Ø",0.048,0.0],["ã",0.048,0.96],["Y",0.0,0.0],["7",4.128,0.0]],"width":8.64,"notes":[{"midi":62,"degree":1,"octave":4,"units":1,"mark":"","hx":2.073},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"S","hx":2.025},{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":6.153}]},{"text":"a","hyphen":true,"chars":[["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"gnum","hyphen":false,"chars":[["y",0.0,0.0],["g",4.128,0.0]],"width":8.64,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":6.153}]},{"text":"tý","hyphen":true,"chars":[["h",0.0,0.0],["Å",4.152,0.0],["I",4.152,0.0]],"width":8.664,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"Q","hx":2.025},{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":6.177},{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":6.177}]},{"text":"pi","hyphen":true,"chars":[["7",0.0,0.0],["^",5.52,0.0],["%",9.6,0.0]],"width":14.112,"notes":[{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":7.545},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":11.625}]},{"text":"cum,","hyphen":false,"chars":[["h",0.0,0.0],[".",5.04,0.0]],"width":8.112,"notes":[{"midi":69,"degree":5,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"["},{"label":"B","groups":[{"text":"ex","hyphen":true,"chars":[["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"plé","hyphen":true,"chars":[["Þ",0.0,0.0],["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"tis","hyphen":false,"chars":[["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"é","hyphen":true,"chars":[["ß",0.0,0.0],["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"pu","hyphen":true,"chars":[["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"lis,","hyphen":false,"chars":[["d",0.0,0.0],["m",5.16,0.0]],"width":8.232,"notes":[{"midi":64,"degree":2,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"{"},{"label":"C","groups":[{"text":"Cor","hyphen":true,"chars":[["Þ",0.0,0.0],["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"pus","hyphen":false,"chars":[["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"Do","hyphen":true,"chars":[["f",0.0,0.0],["G",3.96,0.0],["Y",3.912,0.0]],"width":8.424,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":5.985},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":5.937}]},{"text":"mí","hyphen":true,"chars":[["Þ",0.0,0.0],["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"ni","hyphen":true,"chars":[["d",0.0,0.0]],"width":4.512,"notes":[{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"cum","hyphen":false,"chars":[["s",0.0,0.0],["m",5.04,0.0]],"width":8.112,"notes":[{"midi":62,"degree":1,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"["},{"label":"D","groups":[{"text":"da","hyphen":true,"chars":[["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"tum","hyphen":false,"chars":[["Ü",0.0,0.0],["s",0.0,0.0]],"width":4.512,"notes":[{"midi":62,"degree":1,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"di","hyphen":true,"chars":[["a",0.0,0.0]],"width":4.512,"notes":[{"midi":60,"degree":0,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"scí","hyphen":true,"chars":[["D",0.048,0.0],["R",0.0,0.0]],"width":4.512,"notes":[{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":2.073},{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"pu","hyphen":true,"chars":[["s",0.0,0.0]],"width":4.512,"notes":[{"midi":62,"degree":1,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"lis,","hyphen":false,"chars":[["s",0.0,0.0],["m",5.04,0.0]],"width":8.112,"notes":[{"midi":62,"degree":1,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"]"},{"label":"E","groups":[{"text":"Sic","hyphen":false,"chars":[["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"to","hyphen":true,"chars":[["j",0.0,0.0]],"width":4.512,"notes":[{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"tum","hyphen":false,"chars":[["i",0.0,0.0],["j",4.128,0.0]],"width":8.64,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025},{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":6.153}]},{"text":"óm","hyphen":true,"chars":[["ß",0.0,0.0],["g",0.12,0.0]],"width":4.632,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"I","hx":2.145}]},{"text":"ni","hyphen":true,"chars":[["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"bus,","hyphen":false,"chars":[["g",0.0,0.0],[",",5.04,0.0]],"width":8.112,"notes":[{"midi":67,"degree":4,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"["},{"label":"F","groups":[{"text":"quod","hyphen":false,"chars":[["u",0.0,0.0],["h",4.128,0.0]],"width":8.64,"notes":[{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":6.153}]},{"text":"to","hyphen":true,"chars":[["j",0.0,0.0]],"width":4.512,"notes":[{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"tum","hyphen":false,"chars":[["i",0.0,0.0],["j",4.128,0.0]],"width":8.64,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025},{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":6.153}]},{"text":"sín","hyphen":true,"chars":[["à",0.0,0.0],["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"gu","hyphen":true,"chars":[["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"lis,","hyphen":false,"chars":[["h",0.0,0.0],[".",5.16,0.0]],"width":8.232,"notes":[{"midi":69,"degree":5,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"{"},{"label":"G","groups":[{"text":"E","hyphen":true,"chars":[["\\",0.0,0.0],["S",8.16,0.0],["Ø",8.16,0.0],["ã",8.16,0.96],["Y",8.112,0.0],["7",12.36,0.0]],"width":16.872,"notes":[{"midi":62,"degree":1,"octave":4,"units":1,"mark":"","hx":10.185},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"S","hx":10.137},{"midi":70,"degree":6,"octave":4,"units":1,"mark":"","hx":14.385}]},{"text":"jus","hyphen":false,"chars":[["à",0.0,0.0],["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"fa","hyphen":true,"chars":[["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"té","hyphen":true,"chars":[["4",0.0,0.0],["#",5.52,0.0],["Ü",9.6,0.0],["@",9.6,0.0]],"width":14.112,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":7.545},{"midi":62,"degree":1,"octave":4,"units":1,"mark":"I","hx":11.625}]},{"text":"mur","hyphen":false,"chars":[["d",0.0,0.0]],"width":4.512,"notes":[{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"má","hyphen":true,"chars":[["F",0.0,0.0],["T",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ni","hyphen":true,"chars":[["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"bus.","hyphen":false,"chars":[["d",0.0,0.0],["m",5.04,0.0]],"width":8.112,"notes":[{"midi":64,"degree":2,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"}"}]},{"title":"Dedit fragilibus","phrases":[{"label":"A","groups":[{"text":"De","hyphen":true,"chars":[["S",0.0,0.0],["Ø",0.0,0.0],["ã",0.12,0.96],["Y",0.072,0.0],["7",4.2,0.0]],"width":8.712,"notes":[{"midi":62,"degree":1,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"S","hx":2.097},{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":6.225}]},{"text":"dit","hyphen":false,"chars":[["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"fra","hyphen":true,"chars":[["y",0.0,0.0],["g",4.128,0.0]],"width":8.64,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":6.153}]},{"text":"gí","hyphen":true,"chars":[["h",0.0,0.0],["Å",4.152,0.0],["I",4.152,0.0]],"width":8.664,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"Q","hx":2.025},{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":6.177},{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":6.177}]},{"text":"li","hyphen":true,"chars":[["7",0.0,0.0],["^",5.52,0.0],["%",9.6,0.0]],"width":14.112,"notes":[{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":7.545},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":11.625}]},{"text":"bus","hyphen":false,"chars":[["h",0.0,0.0],[".",5.16,0.0]],"width":8.232,"notes":[{"midi":69,"degree":5,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"["},{"label":"B","groups":[{"text":"cór","hyphen":true,"chars":[["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"po","hyphen":true,"chars":[["Þ",0.0,0.0],["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"ris","hyphen":false,"chars":[["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"fér","hyphen":true,"chars":[["ß",0.0,0.0],["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"cu","hyphen":true,"chars":[["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"lum,","hyphen":false,"chars":[["d",0.0,0.0],["m",5.16,0.0]],"width":8.232,"notes":[{"midi":64,"degree":2,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"{"},{"label":"C","groups":[{"text":"De","hyphen":true,"chars":[["Þ",0.0,0.0],["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"dit","hyphen":false,"chars":[["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"et","hyphen":false,"chars":[["f",0.0,0.0],["G",4.08,0.0],["Y",4.032,0.0]],"width":8.544,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":6.105},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":6.057}]},{"text":"trí","hyphen":true,"chars":[["Þ",0.0,0.0],["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"sti","hyphen":true,"chars":[["d",0.0,0.0]],"width":4.512,"notes":[{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"bus","hyphen":false,"chars":[["s",0.0,0.0],["m",5.16,0.0]],"width":8.232,"notes":[{"midi":62,"degree":1,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"["},{"label":"D","groups":[{"text":"sán","hyphen":true,"chars":[["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"gui","hyphen":true,"chars":[["Ü",0.0,0.0],["s",0.0,0.0]],"width":4.512,"notes":[{"midi":62,"degree":1,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"nis","hyphen":false,"chars":[["a",0.0,0.0]],"width":4.512,"notes":[{"midi":60,"degree":0,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"pó","hyphen":true,"chars":[["D",0.048,0.0],["R",0.0,0.0]],"width":4.512,"notes":[{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":2.073},{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"cu","hyphen":true,"chars":[["s",0.0,0.0]],"width":4.512,"notes":[{"midi":62,"degree":1,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"lum,","hyphen":false,"chars":[["s",0.0,0.0],["m",5.04,0.0]],"width":8.112,"notes":[{"midi":62,"degree":1,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"]"},{"label":"E","groups":[{"text":"Di","hyphen":true,"chars":[["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"cens:","hyphen":false,"chars":[["j",0.0,0.0]],"width":4.512,"notes":[{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"Ac","hyphen":true,"chars":[["i",0.0,0.0],["j",4.128,0.0]],"width":8.64,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025},{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":6.153}]},{"text":"cí","hyphen":true,"chars":[["ß",0.0,0.0],["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"pi","hyphen":true,"chars":[["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"te","hyphen":false,"chars":[["g",0.0,0.0],[",",5.04,0.0]],"width":8.112,"notes":[{"midi":67,"degree":4,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"["},{"label":"F","groups":[{"text":"quod","hyphen":false,"chars":[["u",0.0,0.0],["h",4.128,0.0]],"width":8.64,"notes":[{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":6.153}]},{"text":"tra","hyphen":true,"chars":[["j",0.0,0.0]],"width":4.512,"notes":[{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"do","hyphen":false,"chars":[["i",0.0,0.0],["j",4.128,0.0]],"width":8.64,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025},{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":6.153}]},{"text":"vá","hyphen":true,"chars":[["à",0.0,0.0],["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"scu","hyphen":true,"chars":[["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"lum,","hyphen":false,"chars":[["h",0.0,0.0],[".",5.16,0.0]],"width":8.232,"notes":[{"midi":69,"degree":5,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"{"},{"label":"G","groups":[{"text":"Om","hyphen":true,"chars":[["\\",0.0,0.0],["S",8.16,0.0],["Ø",8.16,0.0],["ã",8.16,0.96],["Y",8.112,0.0],["7",12.24,0.0]],"width":16.752,"notes":[{"midi":62,"degree":1,"octave":4,"units":1,"mark":"","hx":10.185},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"S","hx":10.137},{"midi":70,"degree":6,"octave":4,"units":1,"mark":"","hx":14.265}]},{"text":"nes","hyphen":false,"chars":[["à",0.0,0.0],["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"ex","hyphen":false,"chars":[["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"e","hyphen":true,"chars":[["4",0.0,0.0],["#",5.52,0.0],["Ü",9.6,0.0],["@",9.6,0.0]],"width":14.112,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":7.545},{"midi":62,"degree":1,"octave":4,"units":1,"mark":"I","hx":11.625}]},{"text":"o","hyphen":false,"chars":[["d",0.0,0.0]],"width":4.512,"notes":[{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"bí","hyphen":true,"chars":[["F",0.0,0.0],["T",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"bi","hyphen":true,"chars":[["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"te.","hyphen":false,"chars":[["d",0.0,0.0],["m",5.04,0.0]],"width":8.112,"notes":[{"midi":64,"degree":2,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"}"}]},{"title":"Sic sacrificium","phrases":[{"label":"A","groups":[{"text":"Sic","hyphen":false,"chars":[["S",0.0,0.0],["Ø",0.12,0.0],["ã",0.12,0.96],["Y",0.072,0.0],["7",4.2,0.0]],"width":8.712,"notes":[{"midi":62,"degree":1,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"S","hx":2.097},{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":6.225}]},{"text":"sa","hyphen":true,"chars":[["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"cri","hyphen":true,"chars":[["y",0.0,0.0],["g",4.128,0.0]],"width":8.64,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":6.153}]},{"text":"fí","hyphen":true,"chars":[["h",0.0,0.0],["Å",4.152,0.0],["I",4.152,0.0]],"width":8.664,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"Q","hx":2.025},{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":6.177},{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":6.177}]},{"text":"ci","hyphen":true,"chars":[["7",0.0,0.0],["^",5.52,0.0],["%",9.6,0.0]],"width":14.112,"notes":[{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":7.545},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":11.625}]},{"text":"um","hyphen":false,"chars":[["h",0.0,0.0],[".",5.04,0.0]],"width":8.112,"notes":[{"midi":69,"degree":5,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"["},{"label":"B","groups":[{"text":"is","hyphen":true,"chars":[["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"tud","hyphen":false,"chars":[["Þ",0.0,0.0],["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"in","hyphen":true,"chars":[["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"stí","hyphen":true,"chars":[["ß",0.0,0.0],["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"tu","hyphen":true,"chars":[["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"it,","hyphen":false,"chars":[["d",0.0,0.0],["m",5.16,0.0]],"width":8.232,"notes":[{"midi":64,"degree":2,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"{"},{"label":"C","groups":[{"text":"Cu","hyphen":true,"chars":[["Þ",0.0,0.0],["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"jus","hyphen":false,"chars":[["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"of","hyphen":true,"chars":[["f",0.0,0.0],["G",4.08,0.0],["Y",4.032,0.0]],"width":8.544,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":6.105},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":6.057}]},{"text":"fí","hyphen":true,"chars":[["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ci","hyphen":true,"chars":[["d",0.0,0.0]],"width":4.512,"notes":[{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"um","hyphen":false,"chars":[["s",0.0,0.0],["m",5.04,0.0]],"width":8.112,"notes":[{"midi":62,"degree":1,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"["},{"label":"D","groups":[{"text":"com","hyphen":true,"chars":[["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"mít","hyphen":true,"chars":[["Ü",0.0,0.0],["s",0.0,0.0]],"width":4.512,"notes":[{"midi":62,"degree":1,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"ti","hyphen":false,"chars":[["a",0.0,0.0]],"width":4.512,"notes":[{"midi":60,"degree":0,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"vó","hyphen":true,"chars":[["D",0.048,0.0],["R",0.0,0.0]],"width":4.512,"notes":[{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":2.073},{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"lu","hyphen":true,"chars":[["s",0.0,0.0]],"width":4.512,"notes":[{"midi":62,"degree":1,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"it","hyphen":false,"chars":[["s",0.0,0.0],["m",5.04,0.0]],"width":8.112,"notes":[{"midi":62,"degree":1,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"]"},{"label":"E","groups":[{"text":"So","hyphen":true,"chars":[["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"lis","hyphen":false,"chars":[["j",0.0,0.0]],"width":4.512,"notes":[{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"pres","hyphen":true,"chars":[["i",0.0,0.0],["j",4.128,0.0]],"width":8.64,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025},{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":6.153}]},{"text":"bý","hyphen":true,"chars":[["ß",0.0,0.0],["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"te","hyphen":true,"chars":[["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ris,","hyphen":false,"chars":[["g",0.0,0.0],[",",5.16,0.0]],"width":8.232,"notes":[{"midi":67,"degree":4,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"["},{"label":"F","groups":[{"text":"qui","hyphen":true,"chars":[["u",0.0,0.0],["h",4.128,0.0]],"width":8.64,"notes":[{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":6.153}]},{"text":"bus","hyphen":false,"chars":[["j",0.0,0.0]],"width":4.512,"notes":[{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"sic","hyphen":false,"chars":[["i",0.0,0.0],["j",4.128,0.0]],"width":8.64,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025},{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":6.153}]},{"text":"cón","hyphen":true,"chars":[["à",0.0,0.0],["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"gru","hyphen":true,"chars":[["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"it.","hyphen":false,"chars":[["h",0.0,0.0],[".",5.16,0.0]],"width":8.232,"notes":[{"midi":69,"degree":5,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"{"},{"label":"G","groups":[{"text":"Ut","hyphen":false,"chars":[["\\",0.0,0.0],["S",8.16,0.0],["Ø",8.16,0.0],["ã",8.28,0.96],["Y",8.232,0.0],["7",12.36,0.0]],"width":16.872,"notes":[{"midi":62,"degree":1,"octave":4,"units":1,"mark":"","hx":10.185},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"S","hx":10.257},{"midi":70,"degree":6,"octave":4,"units":1,"mark":"","hx":14.385}]},{"text":"su","hyphen":true,"chars":[["à",0.0,0.0],["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"mant,","hyphen":false,"chars":[["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"et","hyphen":false,"chars":[["4",0.0,0.0],["#",5.52,0.0],["Ü",9.6,0.0],["@",9.6,0.0]],"width":14.112,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":7.545},{"midi":62,"degree":1,"octave":4,"units":1,"mark":"I","hx":11.625}]},{"text":"dent","hyphen":false,"chars":[["d",0.0,0.0]],"width":4.512,"notes":[{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"cé","hyphen":true,"chars":[["F",0.0,0.0],["T",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"te","hyphen":true,"chars":[["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ris.","hyphen":false,"chars":[["d",0.0,0.0],["m",5.16,0.0]],"width":8.232,"notes":[{"midi":64,"degree":2,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"}"}]},{"title":"Panis angelicus","phrases":[{"label":"A","groups":[{"text":"Pa","hyphen":true,"chars":[["S",0.048,0.0],["Ø",0.048,0.0],["ã",0.048,0.96],["Y",0.0,0.0],["7",4.128,0.0]],"width":8.64,"notes":[{"midi":62,"degree":1,"octave":4,"units":1,"mark":"","hx":2.073},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"S","hx":2.025},{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":6.153}]},{"text":"nis","hyphen":false,"chars":[["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"an","hyphen":true,"chars":[["y",0.0,0.0],["g",4.128,0.0]],"width":8.64,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":6.153}]},{"text":"gé","hyphen":true,"chars":[["h",0.0,0.0],["Å",4.152,0.0],["I",4.152,0.0]],"width":8.664,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"Q","hx":2.025},{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":6.177},{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":6.177}]},{"text":"li","hyphen":true,"chars":[["7",0.0,0.0],["^",5.52,0.0],["%",9.6,0.0]],"width":14.112,"notes":[{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":7.545},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":11.625}]},{"text":"cus","hyphen":false,"chars":[["h",0.0,0.0],[".",5.16,0.0]],"width":8.232,"notes":[{"midi":69,"degree":5,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"["},{"label":"B","groups":[{"text":"fit","hyphen":false,"chars":[["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"pa","hyphen":true,"chars":[["Þ",0.0,0.0],["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"nis","hyphen":false,"chars":[["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"hó","hyphen":true,"chars":[["ß",0.0,0.0],["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"mi","hyphen":true,"chars":[["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"num;","hyphen":false,"chars":[["d",0.0,0.0],["m",5.04,0.0]],"width":8.112,"notes":[{"midi":64,"degree":2,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"{"},{"label":"C","groups":[{"text":"Dat","hyphen":false,"chars":[["Þ",0.0,0.0],["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"pa","hyphen":true,"chars":[["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"nis","hyphen":false,"chars":[["f",0.0,0.0],["G",4.08,0.0],["Y",4.032,0.0]],"width":8.544,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":6.105},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":6.057}]},{"text":"cǽ","hyphen":true,"chars":[["Þ",0.0,0.0],["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"li","hyphen":true,"chars":[["d",0.0,0.0]],"width":4.512,"notes":[{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"cus","hyphen":false,"chars":[["s",0.0,0.0],["m",5.04,0.0]],"width":8.112,"notes":[{"midi":62,"degree":1,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"["},{"label":"D","groups":[{"text":"fi","hyphen":true,"chars":[["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"gú","hyphen":true,"chars":[["Ü",0.0,0.0],["s",0.0,0.0]],"width":4.512,"notes":[{"midi":62,"degree":1,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"ris","hyphen":false,"chars":[["a",0.0,0.0]],"width":4.512,"notes":[{"midi":60,"degree":0,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"tér","hyphen":true,"chars":[["D",0.048,0.0],["R",0.0,0.0]],"width":4.512,"notes":[{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":2.073},{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"mi","hyphen":true,"chars":[["s",0.0,0.0]],"width":4.512,"notes":[{"midi":62,"degree":1,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"num:","hyphen":false,"chars":[["s",0.0,0.0],["m",5.04,0.0]],"width":8.112,"notes":[{"midi":62,"degree":1,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"]"},{"label":"E","groups":[{"text":"O","hyphen":false,"chars":[["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"res","hyphen":false,"chars":[["j",0.0,0.0]],"width":4.512,"notes":[{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"mi","hyphen":true,"chars":[["i",0.0,0.0],["j",4.128,0.0]],"width":8.64,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025},{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":6.153}]},{"text":"rá","hyphen":true,"chars":[["ß",0.0,0.0],["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"bi","hyphen":true,"chars":[["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"lis!","hyphen":false,"chars":[["g",0.0,0.0],[",",5.04,0.0]],"width":8.112,"notes":[{"midi":67,"degree":4,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"["},{"label":"F","groups":[{"text":"man","hyphen":true,"chars":[["u",0.0,0.0],["h",4.128,0.0]],"width":8.64,"notes":[{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":6.153}]},{"text":"dú","hyphen":true,"chars":[["j",0.0,0.0]],"width":4.512,"notes":[{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"cat","hyphen":false,"chars":[["i",0.0,0.0],["j",4.128,0.0]],"width":8.64,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025},{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":6.153}]},{"text":"Dó","hyphen":true,"chars":[["à",0.0,0.0],["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"mi","hyphen":true,"chars":[["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"num","hyphen":false,"chars":[["h",0.0,0.0],[".",5.04,0.0]],"width":8.112,"notes":[{"midi":69,"degree":5,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"{"},{"label":"G","groups":[{"text":"Pau","hyphen":true,"chars":[["\\",0.0,0.0],["S",8.28,0.0],["Ø",8.28,0.0],["ã",8.28,0.96],["Y",8.232,0.0],["7",12.36,0.0]],"width":16.872,"notes":[{"midi":62,"degree":1,"octave":4,"units":1,"mark":"","hx":10.305},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"S","hx":10.257},{"midi":70,"degree":6,"octave":4,"units":1,"mark":"","hx":14.385}]},{"text":"per,","hyphen":false,"chars":[["à",0.0,0.0],["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"ser","hyphen":true,"chars":[["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"vus,","hyphen":false,"chars":[["4",0.0,0.0],["#",5.52,0.0],["Ü",9.6,0.0],["@",9.6,0.0]],"width":14.112,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":7.545},{"midi":62,"degree":1,"octave":4,"units":1,"mark":"I","hx":11.625}]},{"text":"et","hyphen":false,"chars":[["d",0.0,0.0]],"width":4.512,"notes":[{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"hú","hyphen":true,"chars":[["F",0.0,0.0],["T",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"mi","hyphen":true,"chars":[["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"lis.","hyphen":false,"chars":[["d",0.0,0.0],["m",5.16,0.0]],"width":8.232,"notes":[{"midi":64,"degree":2,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"}"}]},{"title":"Te trina Deitas","phrases":[{"label":"A","groups":[{"text":"Te","hyphen":false,"chars":[["S",0.048,0.0],["Ø",0.048,0.0],["ã",0.048,0.96],["Y",0.0,0.0],["7",4.128,0.0]],"width":8.64,"notes":[{"midi":62,"degree":1,"octave":4,"units":1,"mark":"","hx":2.073},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"S","hx":2.025},{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":6.153}]},{"text":"tri","hyphen":true,"chars":[["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"na","hyphen":false,"chars":[["y",0.0,0.0],["g",4.128,0.0]],"width":8.64,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":6.153}]},{"text":"Dé","hyphen":true,"chars":[["h",0.0,0.0],["Å",4.032,0.0],["I",4.032,0.0]],"width":8.544,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"Q","hx":2.025},{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":6.057},{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":6.057}]},{"text":"i","hyphen":true,"chars":[["7",0.0,0.0],["^",5.52,0.0],["%",9.6,0.0]],"width":14.112,"notes":[{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":7.545},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":11.625}]},{"text":"tas","hyphen":false,"chars":[["h",0.0,0.0],[".",5.04,0.0]],"width":8.112,"notes":[{"midi":69,"degree":5,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"["},{"label":"B","groups":[{"text":"ú","hyphen":true,"chars":[["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"na","hyphen":true,"chars":[["Þ",0.0,0.0],["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"que","hyphen":false,"chars":[["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"pós","hyphen":true,"chars":[["ß",0.0,0.0],["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"ci","hyphen":true,"chars":[["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"mus:","hyphen":false,"chars":[["d",0.0,0.0],["m",5.04,0.0]],"width":8.112,"notes":[{"midi":64,"degree":2,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"{"},{"label":"C","groups":[{"text":"Sic","hyphen":false,"chars":[["Þ",0.0,0.0],["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"nos","hyphen":false,"chars":[["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"tu","hyphen":false,"chars":[["f",0.0,0.0],["G",3.96,0.0],["Y",3.912,0.0]],"width":8.424,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":5.985},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":5.937}]},{"text":"ví","hyphen":true,"chars":[["Þ",0.0,0.0],["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"si","hyphen":true,"chars":[["d",0.0,0.0]],"width":4.512,"notes":[{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ta,","hyphen":false,"chars":[["s",0.0,0.0],["m",5.04,0.0]],"width":8.112,"notes":[{"midi":62,"degree":1,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"["},{"label":"D","groups":[{"text":"sic","hyphen":true,"chars":[["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"ut","hyphen":false,"chars":[["Ü",0.0,0.0],["s",0.0,0.0]],"width":4.512,"notes":[{"midi":62,"degree":1,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"te","hyphen":false,"chars":[["a",0.0,0.0]],"width":4.512,"notes":[{"midi":60,"degree":0,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"có","hyphen":true,"chars":[["D",0.048,0.0],["R",0.0,0.0]],"width":4.512,"notes":[{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":2.073},{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"li","hyphen":true,"chars":[["s",0.0,0.0]],"width":4.512,"notes":[{"midi":62,"degree":1,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"mus;","hyphen":false,"chars":[["s",0.0,0.0],["m",5.04,0.0]],"width":8.112,"notes":[{"midi":62,"degree":1,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"]"},{"label":"E","groups":[{"text":"Per","hyphen":false,"chars":[["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"tu","hyphen":true,"chars":[["j",0.0,0.0]],"width":4.512,"notes":[{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"as","hyphen":false,"chars":[["i",0.0,0.0],["j",4.128,0.0]],"width":8.64,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025},{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":6.153}]},{"text":"sé","hyphen":true,"chars":[["ß",0.0,0.0],["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"mi","hyphen":true,"chars":[["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"tas","hyphen":false,"chars":[["g",0.0,0.0],[",",5.04,0.0]],"width":8.112,"notes":[{"midi":67,"degree":4,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"["},{"label":"F","groups":[{"text":"duc","hyphen":false,"chars":[["u",0.0,0.0],["h",4.128,0.0]],"width":8.64,"notes":[{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"","hx":6.153}]},{"text":"nos","hyphen":false,"chars":[["j",0.0,0.0]],"width":4.512,"notes":[{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"quo","hyphen":false,"chars":[["i",0.0,0.0],["j",4.128,0.0]],"width":8.64,"notes":[{"midi":72,"degree":0,"octave":5,"units":1,"mark":"","hx":2.025},{"midi":71,"degree":6,"octave":4,"units":1,"mark":"","hx":6.153}]},{"text":"tén","hyphen":true,"chars":[["à",0.0,0.0],["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"di","hyphen":true,"chars":[["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"mus,","hyphen":false,"chars":[["h",0.0,0.0],[".",5.04,0.0]],"width":8.112,"notes":[{"midi":69,"degree":5,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"{"},{"label":"G","groups":[{"text":"Ad","hyphen":false,"chars":[["\\",0.0,0.0],["S",8.16,0.0],["Ø",8.16,0.0],["ã",8.28,0.96],["Y",8.232,0.0],["7",12.36,0.0]],"width":16.872,"notes":[{"midi":62,"degree":1,"octave":4,"units":1,"mark":"","hx":10.185},{"midi":69,"degree":5,"octave":4,"units":1,"mark":"S","hx":10.257},{"midi":70,"degree":6,"octave":4,"units":1,"mark":"","hx":14.385}]},{"text":"lu","hyphen":true,"chars":[["à",0.0,0.0],["h",0.0,0.0]],"width":4.512,"notes":[{"midi":69,"degree":5,"octave":4,"units":1,"mark":"I","hx":2.025}]},{"text":"cem","hyphen":false,"chars":[["g",0.0,0.0]],"width":4.512,"notes":[{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"quam","hyphen":false,"chars":[["4",0.0,0.0],["#",5.52,0.0],["Ü",9.6,0.0],["@",9.6,0.0]],"width":14.112,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":7.545},{"midi":62,"degree":1,"octave":4,"units":1,"mark":"I","hx":11.625}]},{"text":"in","hyphen":true,"chars":[["d",0.0,0.0]],"width":4.512,"notes":[{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"há","hyphen":true,"chars":[["F",0.0,0.0],["T",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":67,"degree":4,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"bi","hyphen":true,"chars":[["f",0.0,0.0]],"width":4.512,"notes":[{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":2.025}]},{"text":"tas.","hyphen":false,"chars":[["d",0.0,0.0],["m",5.04,0.0]],"width":8.112,"notes":[{"midi":64,"degree":2,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"}"},{"label":"Amen","groups":[{"text":"A","hyphen":true,"chars":[["d",0.0,0.0],["f",4.08,0.0],["d",8.16,0.0]],"width":12.672,"notes":[{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":2.025},{"midi":65,"degree":3,"octave":4,"units":1,"mark":"","hx":6.105},{"midi":64,"degree":2,"octave":4,"units":1,"mark":"","hx":10.185}]},{"text":"men.","hyphen":false,"chars":[["S",0.0,0.0],["E",0.0,0.0],["N",5.04,0.0],["M",5.16,0.0]],"width":8.232,"notes":[{"midi":62,"degree":1,"octave":4,"units":2,"mark":"","hx":2.025},{"midi":64,"degree":2,"octave":4,"units":2,"mark":"","hx":2.025}]}],"bar":"}"}]}],"order":[{"section":0,"label":"第 1 节 · Sacris solemniis"},{"section":1,"label":"第 2 节 · Noctis recolitur"},{"section":2,"label":"第 3 节 · Post agnum typicum"},{"section":3,"label":"第 4 节 · Dedit fragilibus"},{"section":4,"label":"第 5 节 · Sic sacrificium"},{"section":5,"label":"第 6 节 · Panis angelicus"},{"section":6,"label":"第 7 节 · Te trina Deitas"}],"guide":"S 表示 salicus 的中间音，Q 表示波齿音前一音。全曲共 439 个音，末节含 Amen。","credit":"曲谱取自 The Parish Book of Chant，第 198 曲（CMAA，CC BY 3.0）。"}]};

// 根据演唱顺序展开各段。对经只录谱一次，每次出现都有独立的播放位置。
function openScore(song) {
  const notes = [], groups = [];
  const verses = song.order.map(({section,label}, verse) => {
    const source = song.sections[section];
    const first = notes.length;
    const phrases = source.phrases.map(p => ({
      label: p.label, bar: p.bar,
      groups: p.groups.map(g => {
        const group = groups.length;
        const ids = g.notes.map(n => {
          const id = notes.length;
          let phraseUnits = n.units;
          if (n.mark.includes('H')) {
            // 横线的延长幅度随乐句而定。这里给练唱示范取近似值。
            const atBreak = n === g.notes[g.notes.length-1] && (g === p.groups[p.groups.length-1] || /[,.;:!?]$/.test(g.text));
            phraseUnits *= atBreak ? 1.3 : 1.2;
          }
          notes.push({...n,phraseUnits,id,group,verse});
          return id;
        });
        groups.push({...g,id:group,verse,notes:ids});
        return group;
      })
    }));
    return {title:source.title,label,phrases,first,count:notes.length-first};
  });
  const low = notes.reduce((a,b)=>a.midi<=b.midi?a:b);
  const high = notes.reduce((a,b)=>a.midi>=b.midi?a:b);
  return {song,notes,groups,verses,low,high,chant:song.inkGlyphs?{...book.chant,...song.inkGlyphs}:book.chant,music:book.music};
}
const $ = id => document.getElementById(id);
function setOptions(id,items){
  $(id).options.length=0;
  $(id).append(...items);
}
// 兼容缺少原生对话框的内置浏览器。
for(const dialog of document.querySelectorAll('dialog')){
  if(dialog.showModal)continue;
  dialog.showModal=()=>{dialog.open=true;dialog.setAttribute('open','')};
  dialog.close=()=>{dialog.open=false;dialog.removeAttribute('open');dialog.dispatchEvent(new Event('close'))};
  dialog.onsubmit=e=>{e.preventDefault();dialog.close()};
}
const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
const esc = text => String(text).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const letters = 'CDEFGAB', naturals = [0,2,4,5,7,9,11];
const roots = ['C','D♭','D','E♭','E','F','F♯','G','A♭','A','B♭','B'];
const fifths = [0,-5,2,-3,4,-1,6,1,-4,3,-2,5];
const storageKey = 'chant-practice-songbook-v1';
let saved = {};
try { saved = JSON.parse(localStorage.getItem(storageKey) || '{}'); } catch (_) {}
let D = openScore(book.songs.find(song => song.id === saved.song) || book.songs[0]);
const S = {
  mode: ['chant','staff','number'].includes(saved.mode) ? saved.mode : 'chant',
  shift: clamp(Math.round(Number(saved.shift)||0),-12,12),
  tempo: clamp(Number(saved.tempo)||72,30,180),
  holdMode: saved.holdMode === 'phrase' ? 'phrase' : 'custom',
  holdBeats: Number.isFinite(saved.holdBeats) ? clamp(Math.round(saved.holdBeats*20)/20,0.5,2) : 0.9,
  timbre: preferredSound(saved.timbre,saved.soundChosen),
  volume: Number.isFinite(saved.volume) ? clamp(saved.volume,0,100) : 40,
  verse: clamp(Math.round(Number(saved.verse)||0),0,D.verses.length-1),
  breath: saved.breath !== false, loop: saved.loop === true,
  position: 0, playing: false
};
let ranges = [], total = 0, context = null, master = null, voiceBus = null, nodes = [], token = 0;
let anchorTime = 0, anchorPosition = 0, lastId = null, scrubPlaying = false, scrubbing = false;
let suppressClickUntil = 0;
const waveCache = new WeakMap();
const measure = document.createElement('canvas').getContext('2d');
measure.font = '22px Georgia, "Times New Roman", serif';
let lyricWidths = D.groups.map(g => measure.measureText(g.text).width);

function save() {
  const {mode,shift,tempo,holdMode,holdBeats,timbre,volume,verse,breath,loop} = S;
  try { localStorage.setItem(storageKey, JSON.stringify({song:D.song.id,mode,shift,tempo,holdMode,holdBeats,timbre,soundChosen:true,volume,verse,breath,loop})); } catch (_) {}
}
function timeline() {
  let at = 0;
  ranges = D.verses.map(v => {
    const start = at;
    for (const phrase of v.phrases) {
      for (const gid of phrase.groups) for (const nid of D.groups[gid].notes) {
        const n = D.notes[nid];
        n.playUnits = S.holdMode === 'custom' && n.mark.includes('H') ? S.holdBeats * 2 : n.phraseUnits;
        n.start = at; at += n.playUnits; n.end = at;
      }
      if (S.breath) at += ({'[':.25,'{':.5,']':1,'}':2})[phrase.bar];
    }
    return {start,end:at};
  });
  total = at;
}
function locate(position) {
  let lo = 0, hi = D.notes.length - 1;
  while (lo < hi) {
    const mid = Math.ceil((lo + hi) / 2);
    if (D.notes[mid].start <= position + 1e-7) lo = mid; else hi = mid - 1;
  }
  return D.notes[lo];
}
function frequency(midi) { return 440 * 2 ** ((midi - 69) / 12); }
function rootInfo(shift = S.shift) {
  const midi = 60 + shift, pc = ((midi % 12) + 12) % 12, label = roots[pc];
  const octave = Math.floor(midi / 12) - 1;
  return {label, octave, diatonic:octave*7 + letters.indexOf(label[0]), fifths:fifths[pc]+(D.song.keyFifths || 0)};
}
function pitchFor(note, shift = S.shift) {
  const diatonic = rootInfo(shift).diatonic + note.degree + (note.octave - 4)*7;
  const octave = Math.floor(diatonic / 7), degree = ((diatonic % 7) + 7) % 7;
  const alter = note.midi + shift - (12*(octave+1) + naturals[degree]);
  return {diatonic, octave, degree, alter, label:letters[degree] + (alter < 0 ? '♭' : alter > 0 ? '♯' : '') + octave};
}
function keyAlter(degree) {
  const f = rootInfo().fifths, order = f > 0 ? [3,0,4,1,5,2,6] : [6,2,5,1,4,0,3];
  return order.slice(0,Math.abs(f)).includes(degree) ? Math.sign(f) : 0;
}
function clockText(units) {
  const seconds = Math.max(0,Math.floor(units * 30 / S.tempo));
  return `${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}`;
}
function currentPosition() {
  return S.playing && context ? clamp(anchorPosition + Math.max(0,context.currentTime-anchorTime)*S.tempo/30,0,total) : S.position;
}
function stopNodes() {
  if (!voiceBus) return;
  const bus=voiceBus, oldNodes=nodes, end=context.currentTime+.018;
  nodes=[]; voiceBus=null;
  bus.gain.setValueAtTime(1,context.currentTime);
  bus.gain.linearRampToValueAtTime(0,end);
  for (const node of oldNodes) { node.onended=null; node.stop(end); }
  setTimeout(()=>{
    for (const node of oldNodes) { node.disconnect(); node.envelope?.disconnect(); }
    bus.disconnect();
  },55);
}
function pause() {
  S.position = currentPosition(); S.playing = false; token++; stopNodes(); update();
}
function getAudio() {
  if (!context) {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) throw new Error('此浏览器暂未提供音频播放功能，请用 Safari、Edge 或 Chrome 打开。');
    context = new Audio(); master = context.createGain(); master.connect(context.destination);
  }
  return context;
}
async function audioReady(timbre=S.timbre,volume=S.volume) {
  getAudio();
  master.gain.setValueAtTime(volume / 100, context.currentTime);
  if (context.state !== 'running') await context.resume();
  if (context.state !== 'running') throw new Error('请再次点击播放，以启用浏览器音频。');
  const bank=organRecordings[timbre];
  if(!bank)return timbre;
  const loading=prepareOrgan(timbre);
  if(bank.audio)await loading;
  // 每遍播放固定一种音色，后台下载不影响当前这一遍。
  return bank.buffer?timbre:'synth-'+timbre;
}
const organRecordings = {"organ":{"roots":[{"midi":48,"hz":131.1085,"offset":0.0,"loopStart":1.4497052154195011},{"midi":51,"hz":155.253,"offset":4.35,"loopStart":1.4481632653061225},{"midi":54,"hz":185.2906,"offset":8.7,"loopStart":1.446689342403628},{"midi":57,"hz":219.8352,"offset":13.05,"loopStart":1.4506575963718822},{"midi":60,"hz":260.9285,"offset":17.4,"loopStart":1.4510884353741496},{"midi":63,"hz":310.7655,"offset":21.75,"loopStart":1.4514965986394557},{"midi":66,"hz":369.8722,"offset":26.1,"loopStart":1.451609977324263},{"midi":69,"hz":439.337,"offset":30.45,"loopStart":1.450702947845805},{"midi":72,"hz":522.4503,"offset":34.8,"loopStart":1.4490929705215418},{"midi":75,"hz":620.4441,"offset":39.15,"loopStart":1.4506349206349207},{"midi":78,"hz":739.9723,"offset":43.5,"loopStart":1.4500226757369614},{"midi":81,"hz":880.8878,"offset":47.85,"loopStart":1.449795918367347},{"midi":84,"hz":1046.7908,"offset":52.2,"loopStart":1.45},{"midi":87,"hz":1244.008,"offset":56.55,"loopStart":1.4502040816326531}],"url":"./organ.mp3","bytes":1683342},"quiet":{"roots":[{"midi":48,"hz":130.7372,"offset":0.0,"loopStart":1.4520181405895691},{"midi":51,"hz":155.7409,"offset":4.35,"loopStart":1.4468934240362812},{"midi":54,"hz":185.5632,"offset":8.7,"loopStart":1.449251700680272},{"midi":57,"hz":220.4783,"offset":13.05,"loopStart":1.4475510204081632},{"midi":60,"hz":261.9845,"offset":17.4,"loopStart":1.4503174603174602},{"midi":63,"hz":311.1662,"offset":21.75,"loopStart":1.4491609977324262},{"midi":66,"hz":370.1427,"offset":26.1,"loopStart":1.4489115646258504},{"midi":69,"hz":439.1123,"offset":30.45,"loopStart":1.450249433106576},{"midi":72,"hz":522.171,"offset":34.8,"loopStart":1.450498866213152},{"midi":75,"hz":621.1734,"offset":39.15,"loopStart":1.4503401360544217},{"midi":78,"hz":739.8278,"offset":43.5,"loopStart":1.4497278911564626},{"midi":81,"hz":879.9091,"offset":47.85,"loopStart":1.4499319727891156},{"midi":84,"hz":1044.524,"offset":52.2,"loopStart":1.449750566893424},{"midi":87,"hz":1238.4846,"offset":56.55,"loopStart":1.4503401360544217}],"url":"./quiet.mp3","bytes":1501301}};
const organNoteCache=new Map();

// 旧版本曾在离开页面时自动保存默认的管风琴。
function preferredSound(name,explicit){
  if(name==='organ'&&!explicit)return 'piano';
  return ['organ','quiet','piano','sine'].includes(name)?name:'piano';
}
function soundStatus(){
  for(const id of ['mass-sound','timbre']){
    const field=$(id),label=field.closest('dialog').querySelector('.sound-info');
    const bank=organRecordings[field.value];
    label.hidden=!bank||!(bank.buffer||bank.loading||bank.retryAt);
    if(!label.hidden)label.textContent=bank.buffer?'管风琴录音已就绪，下次播放时使用。':
      bank.loading?'正在准备录音，可以先用合成管风琴练唱。':'录音暂时无法载入，已使用合成管风琴。';
  }
}
async function readRecording(bank){
  const ctx=getAudio();
  if(bank.audio){
    const raw=Uint8Array.from(atob(bank.audio),c=>c.charCodeAt(0));
    return ctx.decodeAudioData(raw.buffer);
  }
  // 只保存完整并且能解码的录音。浏览器禁用缓存时照常播放。
  let cache,stored;
  try{
    cache=await caches.open('tianyin-organ-v1');
    stored=await cache.match(bank.url);
  }catch{}
  let bytes;
  if(stored)bytes=await stored.arrayBuffer();
  else {
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),60000);
    try{
      const response=await fetch(bank.url,{signal:controller.signal});
      if(!response.ok)throw Error('录音下载失败');
      bytes=await response.arrayBuffer();
    }finally{clearTimeout(timer)}
  }
  if(bytes.byteLength!==bank.bytes)throw Error('录音不完整');
  const decoded=await ctx.decodeAudioData(bytes.slice(0));
  if(!stored&&cache)cache.put(bank.url,new Response(bytes,{headers:{'Content-Type':'audio/mpeg'}})).catch(()=>{});
  return decoded;
}
function prepareOrgan(name,retry=false){
  const bank=organRecordings[name];
  if(!bank||bank.buffer||bank.loading||(!retry&&Date.now()<bank.retryAt)){
    soundStatus();
    return bank?.loading;
  }
  bank.loading=readRecording(bank)
    .then(buffer=>{bank.buffer=buffer})
    .catch(()=>{bank.retryAt=Date.now()+30000})
    .finally(()=>{bank.loading=null;soundStatus()});
  soundStatus();
  return bank.loading;
}

function organTone(ctx,midi,seconds,timbre) {
  const bank=organRecordings[timbre];
  const root=bank.roots.reduce((a,b)=>Math.abs(a.midi-midi)<=Math.abs(b.midi-midi)?a:b);
  const rate=frequency(midi)/root.hz, source=bank.buffer, sr=source.sampleRate;
  const held=Math.max(1,Math.round(seconds*rate*sr));
  const key=[timbre,midi,held].join('/');
  if (organNoteCache.has(key)) return organNoteCache.get(key);

  const offset=Math.round(root.offset*sr), release=Math.round((root.offset+2.68)*sr);
  const loopStart=Math.round(root.loopStart*sr), loopEnd=Math.round(2.5*sr);
  const tail=Math.round(1.53*sr), blend=Math.round(.045*sr);
  const buffer=ctx.createBuffer(2,held+tail,sr);
  const tailGain=.88*(1-Math.exp(-seconds/.18));
  // 两声道共用同一拼接点，保留麦克风的空间声像。
  const left=source.getChannelData(0), period=Math.round(sr/root.hz);
  const endOfBody=held<loopEnd?held:loopStart+(held-loopEnd)%(loopEnd-loopStart);
  let best=-Infinity, align=0;
  for(let lag=0;lag<period;lag+=2) {
    let dot=0, power=0;
    for(let j=0;j<period*2;j+=4) {
      const value=left[release+lag+j];
      dot+=left[offset+endOfBody+j]*value; power+=value*value;
    }
    const score=dot/Math.sqrt(power+1e-14);
    if (score>best) { best=score; align=lag; }
  }
  for (let channel=0;channel<2;channel++) {
    const input=source.getChannelData(channel), out=buffer.getChannelData(channel);
    let at=0, read=0;
    while (at<held+blend) {
      const len=Math.min(loopEnd-read,held+blend-at);
      out.set(input.subarray(offset+read,offset+read+len),at);
      at+=len; read=loopStart;
    }
    for(let j=0;j<tail;j++) {
      const recorded=input[release+align+j]*tailGain;
      if (j<blend) {
        const mix=.5-.5*Math.cos(Math.PI*j/blend);
        out[held+j]=out[held+j]*(1-mix)+recorded*mix;
      } else out[held+j]=recorded;
    }
  }
  const tone={buffer,rate};
  organNoteCache.set(key,tone);
  return tone;
}
function disconnectVoice(node) {
  node.disconnect(); node.envelope?.disconnect();
  const index=nodes.indexOf(node);
  if (index>=0) nodes.splice(index,1);
}
function outputBus() {
  if (!voiceBus) { voiceBus=context.createGain(); voiceBus.connect(master); }
  return voiceBus;
}

function makeVoice(ctx, output, midi, start, duration, timbre, tone) {
  if (organRecordings[timbre]) {
    const sample=tone ?? organTone(ctx,midi,duration,timbre);
    const node=ctx.createBufferSource();
    node.buffer=sample.buffer; node.playbackRate.value=sample.rate;
    node.connect(output); node.onended=()=>disconnectVoice(node);
    node.start(start); return node;
  }
  const osc = ctx.createOscillator(), envelope = ctx.createGain();
  osc.frequency.setValueAtTime(frequency(midi),start);
  if (timbre === 'sine') osc.type = 'sine';
  else {
    let cache = waveCache.get(ctx); if (!cache) { cache={}; waveCache.set(ctx,cache); }
    if (!cache[timbre]) {
      const harmonics = timbre==='synth-quiet'?[0,1,.2,.055,.03]:
        timbre==='synth-organ'?[0,1,.58,.12,.28,.04,.08,0,.05]:[0,1,.48,.24,.13,.09,.045,.03,.015];
      cache[timbre] = ctx.createPeriodicWave(new Float32Array(harmonics.length),new Float32Array(harmonics));
    }
    osc.setPeriodicWave(cache[timbre]);
  }
  const attack = Math.min(timbre==='piano' ? .005 : timbre==='sine' ? .016 : .045,duration*.12);
  const release = Math.min(timbre.startsWith('synth-') ? .11 : .035,duration*.2), end = start + duration;
  const level = timbre === 'sine' ? .30 : .34;
  envelope.gain.setValueAtTime(0,start);
  envelope.gain.linearRampToValueAtTime(level,start+attack);
  if (timbre === 'piano') envelope.gain.exponentialRampToValueAtTime(Math.max(.02,level*Math.exp(-duration*2.3)),end-release);
  else envelope.gain.setValueAtTime(level,end-release);
  envelope.gain.linearRampToValueAtTime(0,end);
  osc.connect(envelope); envelope.connect(output);
  osc.envelope = envelope;
  osc.start(start); osc.stop(end);
  osc.onended = () => disconnectVoice(osc);
  return osc;
}
async function playFrom(position = S.position, continuousLoop = false) {
  if (!continuousLoop) pause();
  if (position >= total - .001) position = S.loop ? ranges[S.verse].start : 0;
  S.position = clamp(position,0,total);
  const note = locate(S.position);
  if (S.verse !== note.verse) { S.verse = note.verse; render(); }
  const mine = ++token;
  try {
    const sound=await audioReady(); if (mine !== token) return;
    $('error').hidden = true;
    const limit = S.loop ? ranges[S.verse].end : total, seconds = 30/S.tempo;
    organNoteCache.clear();
    const events=[];
    for (const n of D.notes) {
      if (n.end<=S.position || n.start>=limit) continue;
      const onset=Math.max(n.start,S.position), duration=(n.end-onset)*seconds, midi=n.midi+S.shift;
      const tone=organRecordings[sound]?organTone(context,midi,duration,sound):null;
      events.push({midi,delay:(onset-S.position)*seconds,duration,tone});
    }
    const output=outputBus();
    // 音符准备完毕再设置时钟，第一音与谱面一起起拍。
    S.playing=true; anchorPosition=S.position; anchorTime=context.currentTime+.055;
    for (const e of events) nodes.push(makeVoice(context,output,e.midi,anchorTime+e.delay,e.duration,sound,e.tone));
    // 静音结束标记使段末换气也计入循环长度，播放时钟由音频系统维护。
    const endMarker = context.createBufferSource();
    endMarker.buffer = context.createBuffer(1,1,context.sampleRate); endMarker.connect(master);
    endMarker.start(anchorTime+(limit-S.position)*seconds);
    endMarker.onended = () => {
      disconnectVoice(endMarker);
      if (mine !== token || !S.playing) return;
      S.position = limit; S.playing = false;
      if (S.loop) playFrom(ranges[S.verse].start,true); else update();
    };
    nodes.push(endMarker); update();
  } catch (error) {
    S.playing=false; $('error').textContent=error.message; $('error').hidden=false; update();
  }
}
function changeSetting(change, redraw=false, rebuild=false) {
  const wasPlaying=S.playing, oldPosition=currentPosition(), oldNote=locate(oldPosition);
  const progress=clamp((oldPosition-oldNote.start)/oldNote.playUnits,0,1);
  const rest=Math.max(0,oldPosition-oldNote.end), atEnd=oldPosition>=total;
  pause(); change();
  if (rebuild) {
    timeline();
    const nextStart=D.notes[oldNote.id+1]?.start ?? total;
    S.position=atEnd ? total : Math.min(oldNote.start+progress*oldNote.playUnits+rest,nextStart);
  }
  if (redraw) render();
  refreshControls(); save(); update();
  if (wasPlaying) playFrom(S.position);
}
async function audition(midi) {
  pause(); const mine=++token;
  try {
    const sound=await audioReady(); if (mine!==token) return;
    organNoteCache.clear();
    const tone=organRecordings[sound]?organTone(context,midi,1,sound):null;
    nodes.push(makeVoice(context,outputBus(),midi,context.currentTime+.02,1,sound,tone));
    $('status').textContent='试听音域';
  } catch(error) { $('error').textContent=error.message; $('error').hidden=false; }
}

function path(code,x,y,size=10,chant=false) {
  const d=chant ? D.chant[code] : D.music[code], scale=chant ? size/1000 : size/250;
  return `<path class="music" d="${d}" transform="translate(${x},${y}) scale(${scale},${-scale})"/>`;
}
function line(x1,y1,x2,y2,cls='staff-line') { return `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`; }
function text(x,y,value,cls,extra='') { return `<text x="${x}" y="${y}" class="${cls}" ${extra}>${esc(value)}</text>`; }
function drawMark(n,x,y) {
  if (!n.mark) return '';
  if (n.mark==='S' || n.mark==='Q') return text(x,y,n.mark,'mark');
  return (n.mark.includes('I')?line(x,y-4,x,y+1,'ictus'):'')+
    (n.mark.includes('H')?line(x-4,y-7,x+4,y-7,'ictus'):'');
}
function curve(xs,ys,direction=1,gap=12) {
  if(xs.length<2) return '';
  const x1=xs[0], x2=xs[xs.length-1], y1=ys[0]+direction*gap, y2=ys[ys.length-1]+direction*gap;
  const edge=(direction>0?Math.max(...ys):Math.min(...ys))+direction*(gap+8);
  return `<path class="slur" d="M${x1},${y1} C${x1+(x2-x1)*.3},${edge} ${x2-(x2-x1)*.3},${edge} ${x2},${y2}"/>`;
}
function noteTarget(n,x,y,r=10) {
  const p=pitchFor(n), g=D.groups[n.group];
  const duration = n.mark.includes('H') ? `横线音 · ${n.playUnits / 2} 拍` : `${n.units} 个基本单位`;
  return `<g class="note-hit" data-note="${n.id}" data-midi="${n.midi+S.shift}" data-x="${x}" data-y="${y}" tabindex="0" role="button" aria-label="${esc(g.text)}，${p.label}，第 ${n.id+1} 个音，从此播放"><title>${esc(g.text)} · ${p.label} · ${duration}</title><circle class="halo" cx="${x}" cy="${y}" r="${r}"/><circle class="hit-circle" cx="${x}" cy="${y}" r="${r+3}"/></g>`;
}
function accidental(note) { const p=pitchFor(note); return p.alter!==keyAlter(p.degree) ? (p.alter<0?0xE260:p.alter>0?0xE262:0xE261) : 0; }
function spacing(g) {
  const positions=[0];
  for(const nid of g.notes.slice(1)) positions.push(positions[positions.length-1]+21+(S.mode==='staff'&&accidental(D.notes[nid])?12:0)+(S.mode==='number'&&D.notes[nid].midi%12===10?8:0));
  return positions.map(x=>x-(positions[0]+positions[positions.length-1])/2);
}
function groupWidth(g) {
  const pitchWidth=S.mode==='chant'?g.width*2+18:spacing(g).slice(-1)[0]*2+28;
  return Math.max(pitchWidth,lyricWidths[g.id]+18,30);
}
function drawBar(bar,x,bottom,height) {
  if(S.mode==='chant') return path(bar,x,bottom,96,true);
  if(S.mode==='number') {
    if(bar==='[') return text(x,bottom-1,',','lyric');
    return line(x,bottom-18,x,bottom+5,'bar')+(bar==='}'?line(x+4,bottom-18,x+4,bottom+5,'bar'):'');
  }
  if(bar==='[') return line(x,bottom-height-5,x,bottom-height+6,'bar');
  if(bar==='{') return line(x,bottom-height+7,x,bottom-7,'bar');
  return line(x,bottom-height,x,bottom,'bar')+(bar==='}'?line(x+4,bottom-height,x+4,bottom,'bar'):'');
}
function rowMetrics() {
  if(S.mode==='chant') return {bottom:66,lyricY:100,height:112,prefix:D.song.signature?68:59};
  if(S.mode==='number') return {bottom:49,lyricY:94,height:105,prefix:23};
  // 把谱号、符干、连线和移调后的加线全部计入高度，歌词放在它们下方。
  const bass=S.shift<=-8;
  let top=-56, low=18;
  for(const g of D.groups) {
    const ns=g.notes.map(id=>D.notes[id]);
    const ys=ns.map(n=>-(pitchFor(n).diatonic-(bass?18:30))*5);
    const down=ys.reduce((a,b)=>a+b,0)/ys.length<-18;
    top=Math.min(top,...ys.map(y=>y+(down?0:-32)));
    low=Math.max(low,...ys.map(y=>y+(down?32:0)));
    if(ns.length>1) {
      if(down) top=Math.min(top,Math.min(...ys)-19);
      else low=Math.max(low,Math.max(...ys)+19);
    }
    ns.forEach((n,i)=>{if(accidental(n))top=Math.min(top,ys[i]-20);});
  }
  const bottom=16-top, lyricY=bottom+low+25;
  return {bottom,lyricY,height:lyricY+10,prefix:63+Math.abs(rootInfo().fifths)*10};
}
function phraseWidth(phrase) {
  return phrase.groups.reduce((sum,id)=>sum+groupWidth(D.groups[id]),0)+(phrase.bar?24:0);
}
// 先按词换行。只有单个词比整行还宽，才从音节间拆开。
function packRows(verse,width,prefix) {
  const rows=[], limit=width-prefix-20;
  let row=[], used=0;
  function nextLine() {
    if (row.length) rows.push(row);
    row=[]; used=0;
  }
  for (const phrase of D.verses[verse].phrases) {
    if (row.length && (row.length>=2 || used+phraseWidth(phrase)>limit)) nextLine();
    let word=[], fragment;
    function add(ids, size) {
      if (!fragment) { fragment={label:phrase.label,groups:[],bar:''}; row.push(fragment); }
      fragment.groups.push(...ids); used+=size;
    }
    for (const gid of phrase.groups) {
      word.push(gid);
      const isLast=gid===phrase.groups[phrase.groups.length-1];
      if (D.groups[gid].hyphen && !isLast) continue;
      const tail=isLast?24:0;
      const size=word.reduce((n,id)=>n+groupWidth(D.groups[id]),0);
      if (used && used+size+tail>limit) { nextLine(); fragment=null; }
      if (size+tail<=limit) add(word,size);
      else for (const id of word) {
        const w=groupWidth(D.groups[id]);
        if (used && used+w+(id===gid?tail:0)>limit) { nextLine(); fragment=null; }
        add([id],w);
      }
      word=[];
    }
    fragment.bar=phrase.bar; used+=24;
  }
  nextLine();
  return rows;
}
// 词内只留连字符的宽度，词间多留一点空白。符群宽于歌词时，以符群为准。
function syllableWidth(g) {
  let ink=g.width*2;
  if (S.mode!=='chant') {
    const span=spacing(g).slice(-1)[0]*2;
    ink=span+(S.mode==='staff'?25:20);
    if (S.mode==='number' && D.notes[g.notes[0]].midi%12===10) ink+=13;
  }
  return Math.max(ink,lyricWidths[g.id],14);
}
function lyricGaps(previous) {
  if (!previous) return [0,0];
  if (previous.bar) return [11,14];
  return previous.group.hyphen?[8,3]:[18,15];
}
function engraveVerse(verse,width,prefix) {
  const limit=width-prefix-18, tokens=[], words=[];
  let word=[];
  for (const phrase of D.verses[verse].phrases) {
    for (const id of phrase.groups) {
      const group=D.groups[id];
      const bar=id===phrase.groups[phrase.groups.length-1]?phrase.bar:'';
      const syllable={group,bar,cell:syllableWidth(group)};
      word.push(syllable);
      if (!group.hyphen || bar) { words.push(word); word=[]; }
    }
  }
  function naturalWidth(syllables) {
    return syllables.reduce((sum,s,i)=>sum+lyricGaps(syllables[i-1])[0]+s.cell+(s.bar?24:0),0);
  }
  for (const syllables of words) {
    if (naturalWidth(syllables)<=limit) tokens.push(syllables);
    else for (const s of syllables) tokens.push([s]);
  }
  // 在整段里选行尾，优先用分句线断行，避免末行只剩一个短词。
  const n=tokens.length, costs=Array(n+1).fill(Infinity), ends=[];
  const widths=tokens.map(naturalWidth);
  costs[n]=0;
  for (let from=n-1;from>=0;from--) {
    let used=0;
    for (let to=from;to<n;to++) {
      if (to>from) used+=lyricGaps(tokens[to-1][tokens[to-1].length-1])[0];
      used+=widths[to];
      if (used>limit && to>from) break;
      const last=tokens[to][tokens[to].length-1], final=to===n-1;
      const slack=Math.max(0,1-used/limit);
      let cost=8+slack*slack*(final?74:128);
      if (!final && !last.bar) cost+=7;
      if (!final && /^(et|in|ad|a|de|ut)$/i.test(tokens[to].map(s=>s.group.text).join(''))) cost+=10;
      if (to===from && (from>0 || !final)) cost+=22;
      cost+=costs[to+1];
      if (cost<costs[from]) { costs[from]=cost; ends[from]=to+1; }
    }
  }
  const rows=[];
  for (let from=0;from<n;from=ends[from]) {
    const syllables=tokens.slice(from,ends[from]).flat();
    const growth=syllables.reduce((sum,s,i)=>sum+lyricGaps(syllables[i-1])[1],0);
    const stretch=growth?clamp((limit-naturalWidth(syllables))/growth,0,1):0;
    let x=prefix;
    const row=[]; let phrase={label:'',groups:[],bar:''};
    const centers=new Map();
    for (let i=0;i<syllables.length;i++) {
      const {group,bar,cell}=syllables[i];
      const [gap,expand]=lyricGaps(syllables[i-1]);
      x+=gap+expand*stretch;
      centers.set(group.id,x+cell/2);
      x+=cell;
      phrase.groups.push(group.id);
      if (bar) {
        phrase.bar=bar; phrase.barX=x+9;
        row.push(phrase); phrase={label:'',groups:[],bar:''};
        x+=24;
      }
    }
    if (phrase.groups.length) row.push(phrase);
    row.centers=centers;
    row.staffEnd=ends[from]===n ? Math.min(width-10,x) : width-10;
    rows.push(row);
  }
  return rows;
}
let bookScaleKey='', bookScale=1;
function bookLayout(width,height) {
  const metrics=rowMetrics();
  if (S.mode==='chant') Object.assign(metrics,{bottom:65,lyricY:91,height:111,prefix:57});
  if (S.mode==='number') Object.assign(metrics,{lyricY:87,height:102});
  const key=[width,height,S.mode,S.mode==='staff'?S.shift:0].join('/');
  if (key!==bookScaleKey) {
    bookScaleKey=key;
    bookScale=clamp(.81+(width-360)/2500,.79,1.07);
    // 平板尽量让最长的一节和预览同屏。手机保留字号，可以上下滚动。
    if (width>=600) {
      const sections=new Map(D.song.order.map(({section},i)=>[section,i]));
      for (;bookScale>.86;bookScale=Math.max(.86,bookScale-.025)) {
        const longest=Math.max(...Array.from(sections.values(),i=>
          engraveVerse(i,width/bookScale,metrics.prefix).length));
        if (metrics.height*bookScale*(longest+.84)+105<=height) break;
      }
    }
  }
  const scale=bookScale;
  const next=S.verse+1<D.verses.length;
  // 同一设备上的对经和经节用同一字号，进入短对经时不会突然放大。
  const baseWidth=width/scale;
  const rows=engraveVerse(S.verse,baseWidth,metrics.prefix);
  const previewWidth=width/(scale*.84);
  const preview=next?engraveVerse(S.verse+1,previewWidth,metrics.prefix)[0]:null;
  return {metrics,baseWidth,rows,preview,previewWidth};
}

function fitLayout(width,height) {
  if (D.song.id==='rorate') return bookLayout(width,height);
  const metrics=rowMetrics(), hasNext=S.verse+1<D.verses.length;
  const minimum=.74, maximum=width<600?1.08:1.55;
  for(let step=0;;step++) {
    const scale=Math.max(minimum,maximum-step*.045), baseWidth=width/scale;
    const rows=packRows(S.verse,baseWidth,metrics.prefix);
    const preview=hasNext?packRows(S.verse+1,baseWidth,metrics.prefix)[0]:null;
    const needed=(rows.length+(hasNext?1:0))*metrics.height*scale+(hasNext?42:0);
    if(needed<=height || scale===minimum) return {metrics,baseWidth,rows,preview};
  }
}
function drawRows(rows,layout,preview=false) {
  const {bottom,lyricY,height,prefix}=layout.metrics, rowWidth=layout.baseWidth, bass=S.shift<=-8;
  return rows.map((phrases,ri)=>{
    const groups=phrases.flatMap(p=>p.groups).map(id=>D.groups[id]);
    const extra=phrases.centers?0:(rowWidth-prefix-20-phrases.filter(p=>p.bar).length*24-groups.reduce((sum,g)=>sum+groupWidth(g),0))/groups.length;
    const staffEnd=phrases.staffEnd ?? rowWidth-11;
    let svg=text(3,S.mode==='number'?48:bottom-22,phrases.map(p=>p.label).filter(Boolean).join(' / '),'phrase-label');
    if(S.mode==='chant') {
      for(let k=0;k<4;k++) svg+=line(23,bottom-k*16.128-.48,staffEnd,bottom-k*16.128-.48,'chant-line');
      svg+=path('B',26,bottom,96,true);
      if(D.song.signature) svg+=path(D.song.signature,43,bottom,96,true);
    }
    if(S.mode==='staff') {
      for(let k=0;k<5;k++) svg+=line(23,bottom-k*10,staffEnd,bottom-k*10);
      svg+=path(bass?0xE062:0xE050,28,bottom-(bass?30:10));
      const f=rootInfo().fifths;
      const pos=f>0 ? (bass?[24,21,25,22,19,23,20]:[38,35,39,36,33,37,34]) : (bass?[20,23,19,22,18,21,17]:[34,37,33,36,32,35,31]);
      for(let i=0;i<Math.abs(f);i++) svg+=path(f>0?0xE262:0xE260,62+i*10,bottom-(pos[i]-(bass?18:30))*5);
    }
    let x=prefix; const lyrics=[], targets=[];
    for(const phrase of phrases) {
      for(const gid of phrase.groups) {
        const g=D.groups[gid], gw=phrases.centers?0:groupWidth(g)+extra;
        const cx=phrases.centers?phrases.centers.get(gid):x+gw/2;
        const ns=g.notes.map(id=>D.notes[id]), xs=spacing(g).map(off=>cx+off);
        if(S.mode==='chant') {
          const left=cx-g.width;
          for(const [ch,dx,dy] of g.chars) svg+=path(ch,left+dx*2,bottom-dy*2,96,true);
          ns.forEach(n=>targets.push(noteTarget(n,left+n.hx*2,bottom-(n.degree+7*(n.octave-4)-1)*8.064,9)));
        } else if(S.mode==='number') {
          ns.forEach((n,i)=>{
            const nx=xs[i]; svg+=text(nx,bottom,n.degree+1,'number');
            if(n.midi%12===10) svg+=path(0xE260,nx-16,bottom-7,7);
            if(n.octave===5) svg+=`<circle fill="currentColor" cx="${nx}" cy="${bottom-26}" r="1.8"/>`;
            if(n.units===1) svg+=line(nx-7,bottom+5,nx+7,bottom+5,'underbar');
            svg+=drawMark(n,nx,10); targets.push(noteTarget(n,nx,bottom-9,15));
          });
          svg+=curve(xs,ns.map(()=>bottom),1,12);
        } else {
          const ys=ns.map(n=>bottom-(pitchFor(n).diatonic-(bass?18:30))*5);
          const down=ys.reduce((a,b)=>a+b,0)/ys.length<bottom-18;
          const beam=ns.length>1 && ns.every(n=>n.units===1);
          const beamY=down?Math.max(...ys)+32:Math.min(...ys)-32;
          ns.forEach((n,i)=>{
            const nx=xs[i], ny=ys[i], st=(bottom-ny)/5;
            for(let k=-2;k>=st;k-=2) svg+=line(nx-9,bottom-k*5,nx+9,bottom-k*5,'ledger');
            for(let k=10;k<=st;k+=2) svg+=line(nx-9,bottom-k*5,nx+9,bottom-k*5,'ledger');
            const acc=accidental(n); if(acc) svg+=path(acc,nx-21,ny,9);
            svg+=path(0xE0A4,nx-5.9,ny);
            const stemx=nx+(down?-5.4:5.4), end=beam?beamY:ny+(down?32:-32);
            svg+=line(stemx,ny+(down?-1:1),stemx,end,'stem');
            if(n.units===1&&!beam) svg+=path(down?0xE241:0xE240,stemx,end);
            svg+=drawMark(n,nx,12); targets.push(noteTarget(n,nx,ny,11));
          });
          if(beam) svg+=`<rect class="beam" x="${xs[0]+(down?-5.4:5.4)}" y="${beamY-(down?4:0)}" width="${xs[xs.length-1]-xs[0]+1}" height="4"/>`;
          svg+=curve(xs,ys,down?-1:1,11);
        }
        svg+=text(cx,lyricY,g.text,'lyric',preview?'':`data-group="${g.id}"`);
        lyrics.push({x:cx,g}); x+=gw;
      }
      if(phrase.bar) { svg+=drawBar(phrase.bar,phrase.barX ?? x+10,bottom,40); x+=24; }
    }
    for(let i=0;i<lyrics.length-1;i++) if(lyrics[i].g.hyphen) {
      const a=lyrics[i],b=lyrics[i+1]; svg+=text((a.x+lyricWidths[a.g.id]/2+b.x-lyricWidths[b.g.id]/2)/2,lyricY,'-','hyphen');
    }
    if(lyrics[lyrics.length-1].g.hyphen) {
      const last=lyrics[lyrics.length-1];
      svg+=text(last.x+lyricWidths[last.g.id]/2+5,lyricY,'-','hyphen');
    }
    return `<div class="score-row" data-row="${ri}"><svg xmlns="http://www.w3.org/2000/svg" width="${rowWidth}" height="${height}" viewBox="0 0 ${rowWidth} ${height}" role="group" aria-label="${preview?'下一段预览，':''}${phrases.some(p=>p.label)?'乐句 '+phrases.map(p=>p.label).join('、'):'第 '+(ri+1)+' 行乐谱'}">${svg}${preview?'':targets.join('')}</svg></div>`;
  }).join('');
}
function render() {
  if($('gregorian').hidden)return;
  const engraved=D.song.id==='rorate';
  $('sheet').setAttribute('data-engraving',engraved?'book':'hymn');
  const width=Math.max(240,$('sheet').clientWidth), height=Math.max(180,$('sheet').clientHeight-8);
  const layout=fitLayout(width,height);
  const section=D.verses[S.verse], label=section.label.split(' · ')[0];
  const heading=engraved?`<div class="score-heading"><span class="rubric">${esc(label)}</span><span class="incipit" lang="la">${esc(section.title)}</span></div>`:'';
  const single=engraved && layout.rows.length===1;
  const mainWidth=single?Math.min(layout.baseWidth,layout.rows[0].staffEnd+23):layout.baseWidth;
  const music=drawRows(layout.rows,{...layout,baseWidth:mainWidth});
  $('score').innerHTML=engraved?`<div class="book-column" style="width:${100*mainWidth/layout.baseWidth}%">${heading}${music}</div>`:music;
  $('next-preview').hidden=!layout.preview;
  $('next-caption').textContent=layout.preview?`下一段 · ${D.verses[S.verse+1].label}`:'';
  const repeated=!!layout.preview && D.song.order[S.verse].section===D.song.order[S.verse+1].section;
  const nextMusic=layout.preview?drawRows([layout.preview],{...layout,baseWidth:layout.previewWidth ?? layout.baseWidth},true):'';
  $('repeat-preview').hidden=!repeated;
  if (!repeated) $('repeat-preview').open=false;
  $('next-caption').hidden=repeated;
  $('next-score').hidden=repeated;
  $('next-score').innerHTML=repeated?'':nextMusic;
  $('repeat-score').innerHTML=repeated?nextMusic:'';
  $('next-preview').setAttribute('aria-labelledby',repeated?'repeat-summary':'next-caption');
  lastId=null; refreshControls(); update();
}
function refreshControls() {
  $('verse').value=S.verse;
  $('tempo').value=S.tempo; $('tempo-range').value=S.tempo;
  $('hold-mode').value=S.holdMode; $('hold-controls').hidden=S.holdMode==='phrase';
  $('hold-beats').value=S.holdBeats; $('hold-label').value=`${S.holdBeats} 拍`;
  $('transpose').value=S.shift; $('timbre').value=S.timbre; $('volume').value=S.volume;
  $('volume-label').textContent=`${S.volume}%`;
  $('shift-label').textContent=S.shift===0?'原音高':`${S.shift<0?'降':'升'} ${Math.abs(S.shift)} 个半音`;
  $('down').disabled=S.shift===-12; $('up').disabled=S.shift===12;
  ['loop','breath'].forEach(k=>$(k).checked=S[k]);
  document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===S.mode)));
  const root=rootInfo(); $('tonic').textContent=`1 = ${root.label}${root.octave}`;
  const {low,high}=D;
  $('low').textContent=pitchFor(low).label; $('high').textContent=pitchFor(high).label;
  $('low').setAttribute('aria-label',`试听最低音 ${pitchFor(low).label}`);
  $('high').setAttribute('aria-label',`试听最高音 ${pitchFor(high).label}`);
  $('verse-title').textContent=`${D.song.title} · ${D.verses[S.verse].label}`;
  $('score-caption').textContent=({chant:`四线方块谱 · 最上方 do = ${root.label}${root.octave+1}`,staff:`实际音高 · ${S.shift<=-8?'低音谱号':'高音谱号'}`,number:`相对唱名 · 1 = ${root.label}${root.octave}`})[S.mode]+' · 点击音符起播';
  $('verse-counter').textContent=`${D.verses[S.verse].label.split(' · ')[0]}（${S.verse+1}/${D.verses.length}）`;
  $('previous-verse').disabled=S.verse===0;
  $('next-verse').disabled=S.verse===D.verses.length-1;
  $('seek').max=total; $('duration').textContent=clockText(total);
}
function update() {
  const pos=currentPosition(), n=locate(pos), inSound=pos<n.end-1e-6;
  if(S.playing&&n.verse!==S.verse && !S.loop) { S.verse=n.verse; $('sheet').scrollTop=0; render(); return; }
  if(!scrubbing) $('seek').value=pos;
  $('seek').setAttribute('aria-valuetext',`${clockText(pos)}，共 ${clockText(total)}`);
  $('elapsed').textContent=clockText(pos);
  $('play-label').textContent=S.playing?'暂停':pos>=total-.01?'重播':'播放';
  $('play-icon').textContent=S.playing?'Ⅱ':'▶'; $('play').setAttribute('aria-label',S.playing?'暂停':'播放');
  $('status').textContent=pos>=total-.01?'播放完成':S.playing?(inSound?`第 ${n.verse+1} 段 · ${n.id-D.verses[n.verse].first+1}/${D.verses[n.verse].count}`:'换气'):pos===ranges[S.verse].start?'准备就绪':'已暂停';
  $('now-note').textContent=pitchFor(n).label; $('now-lyric').textContent=D.groups[n.group].text;
  const id=(inSound||!S.playing)?n.id:-1;
  if(lastId!==id) {
    document.querySelectorAll('.is-active').forEach(el=>el.classList.remove('is-active'));
    const hit=document.querySelector(`[data-note="${id}"]`);
    if(hit) {
      hit.classList.add('is-active');
      const sheet=$('sheet'), box=hit.closest('.score-row').getBoundingClientRect(), frame=sheet.getBoundingClientRect();
      if (S.playing && (box.top<frame.top-2 || box.bottom>frame.bottom+2))
        sheet.scrollTop+=box.top-frame.top;
       document.querySelector(`[data-group="${n.group}"]`)?.classList.add('is-active');
    }
    lastId=id;
  }
}
function seek(position,resume=false) {
  pause(); S.position=clamp(position,0,total);
  const vi=locate(S.position).verse;
  if(S.verse!==vi) { S.verse=vi; render(); } else update();
  refreshControls(); if(resume) playFrom(S.position);
}
function goVerse(verse) {
  if(verse<0||verse>=D.verses.length||verse===S.verse)return;
  seek(ranges[verse].start,S.playing);$('sheet').scrollTop=0;save();
}

function songControls() {
  $('song').value=D.song.id;
  setOptions('verse',D.verses.map((v,i)=>new Option(v.label,String(i))));
  $('song-credit').textContent=D.song.credit;
  $('song-guide').textContent=D.song.guide;
  $('hold-setting').hidden=!D.notes.some(n=>n.mark.includes('H'));
  document.title=D.song.title+' · 圣咏练唱';
}
setOptions('song',book.songs.map(s=>new Option(s.title,s.id)));
songControls();
$('song').onchange=e=>{
  pause();
  D=openScore(book.songs.find(song=>song.id===e.target.value));
  lyricWidths=D.groups.map(g=>measure.measureText(g.text).width);
  S.verse=0; S.position=0;
  $('error').hidden=true;
  songControls(); timeline(); render(); $('sheet').scrollTop=0; save();
};
$('play').onclick=()=>S.playing?pause():playFrom();
$('restart').onclick=()=>{seek(ranges[S.verse].start);$('sheet').scrollTop=0;};
$('verse').onchange=e=>goVerse(Number(e.target.value));
$('previous-verse').onclick=()=>goVerse(S.verse-1);
$('next-verse').onclick=()=>goVerse(S.verse+1);
$('settings-open').onclick=()=>{$('settings-panel').showModal();$('settings-open').setAttribute('aria-expanded','true');};
$('settings-close').onclick=()=>$('settings-panel').close();
$('settings-panel').addEventListener('close',()=>$('settings-open').setAttribute('aria-expanded','false'));
$('settings-panel').addEventListener('click',e=>{
  const r=e.currentTarget.getBoundingClientRect();
  if(e.target===e.currentTarget&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))e.currentTarget.close();
});
document.querySelectorAll('[data-mode]').forEach(button=>button.onclick=()=>{S.mode=button.dataset.mode;render();save();});
$('tempo-range').oninput=e=>changeSetting(()=>S.tempo=Number(e.target.value));
$('tempo').onchange=e=>changeSetting(()=>S.tempo=clamp(Number(e.target.value)||72,30,180));
$('hold-mode').onchange=e=>changeSetting(()=>S.holdMode=e.target.value,true,true);
$('hold-beats').oninput=e=>{ $('hold-label').value=`${e.target.value} 拍`; };
$('hold-beats').onchange=e=>changeSetting(()=>S.holdBeats=e.target.valueAsNumber,true,true);
$('transpose').oninput=e=>changeSetting(()=>S.shift=Number(e.target.value),true);
$('down').onclick=()=>changeSetting(()=>S.shift=Math.max(-12,S.shift-1),true);
$('up').onclick=()=>changeSetting(()=>S.shift=Math.min(12,S.shift+1),true);
$('original').onclick=()=>changeSetting(()=>S.shift=0,true);
$('timbre').onchange=e=>{prepareOrgan(e.target.value,true);changeSetting(()=>S.timbre=e.target.value)};
$('volume').oninput=e=>{S.volume=Number(e.target.value);if(master)master.gain.setTargetAtTime(S.volume/100,context.currentTime,.015);$('volume-label').textContent=`${S.volume}%`;save();};
$('loop').onchange=e=>changeSetting(()=>S.loop=e.target.checked);
$('breath').onchange=e=>changeSetting(()=>S.breath=e.target.checked,false,true);
$('low').onclick=()=>audition(D.low.midi+S.shift); $('high').onclick=()=>audition(D.high.midi+S.shift);
$('seek').oninput=e=>{if(!scrubbing){scrubPlaying=S.playing;pause();scrubbing=true;}S.position=Number(e.target.value);const vi=locate(S.position).verse;if(vi!==S.verse){S.verse=vi;render();}update();};
$('seek').onchange=()=>{scrubbing=false;update();if(scrubPlaying)playFrom(S.position);scrubPlaying=false;};
$('score').addEventListener('click',event=>{
  if(Date.now()<suppressClickUntil)return;
  const lyric=event.target.closest('[data-group]');
  if(lyric){playFrom(D.notes[D.groups[Number(lyric.dataset.group)].notes[0]].start);return;}
  const svg=event.target.closest('svg');if(!svg)return;
  const point=new DOMPoint(event.clientX,event.clientY).matrixTransform(svg.getScreenCTM().inverse());
  let closest=null,distance=Infinity;
  svg.querySelectorAll('[data-note]').forEach(el=>{const d=(point.x-Number(el.dataset.x))**2+(point.y-Number(el.dataset.y))**2;if(d<distance){closest=el;distance=d;}});
  if(closest&&distance<34**2)playFrom(D.notes[Number(closest.dataset.note)].start);
});
$('score').addEventListener('keydown',event=>{const el=event.target.closest('[data-note]');if(el&&(event.key==='Enter'||event.key===' ')){event.preventDefault();event.stopPropagation();playFrom(D.notes[Number(el.dataset.note)].start);}});
document.addEventListener('keydown',event=>{
  if($('gregorian').hidden||$('settings-panel').open)return;
  if(event.target.matches('input,select,textarea,button,summary,[data-note]'))return;
  if(event.code==='Space'){event.preventDefault();S.playing?pause():playFrom();}
  if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();goVerse(S.verse+(event.key==='ArrowLeft'?-1:1));}
});
let gesture=null;
$('sheet').addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0){gesture=null;return;}
  gesture={id:e.pointerId,x:e.clientX,y:e.clientY,time:Date.now()};
});
$('sheet').addEventListener('pointercancel',()=>gesture=null);
$('sheet').addEventListener('pointerup',e=>{
  if(!gesture||e.pointerId!==gesture.id)return;
  const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y,elapsed=Date.now()-gesture.time;
  gesture=null;
  if(Math.hypot(dx,dy)>12)suppressClickUntil=Date.now()+500;
  if(Math.abs(dx)>=60&&Math.abs(dx)>Math.abs(dy)*1.6&&elapsed<1200){
    goVerse(S.verse+(dx<0?1:-1));
  }
});
let previousSize='',resizeFrame;
if(window.ResizeObserver)new ResizeObserver(entries=>{
  const r=entries[0].contentRect,size=Math.round(r.width)+'x'+Math.round(r.height);
  if(size!==previousSize){previousSize=size;cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(render);}
}).observe($('sheet'));
else window.addEventListener('resize',render);
window.addEventListener('pagehide',()=>{pause();save();});
timeline();S.position=ranges[S.verse].start;render();
function frame(){if(S.playing)update();requestAnimationFrame(frame);}requestAnimationFrame(frame);

(()=>{
// 四分音符占 4 格。相邻两音均分一拍，5.4 表示附点八分音符接十六分音符。
// 5.、5/、5- 分别为附点四分、八分、二分。~ 延音，_ 表示沿用上个字。
const parts = {一:'一声部',二:'二声部',三:'三声部',男:'男声',女:'女声',合:'合唱',奏:'器乐上声部',伴:'器乐下声部'};
const instruments = p => p==='奏'||p==='伴';
function parseBar(src, lyrics, part) {
  let at=0;
  const notes=[];
  for(const word of src.trim().split(/\s+/).filter(Boolean)) {
    const flags=word.match(/[~!ov>]+$/)?.[0]||'';
    const plain=word.slice(0,word.length-flags.length);
    const pair=plain.match(/^([#b]?[0-7][',]?)(\.?)([#b]?[0-7][',]?)$/);
    const single=plain.match(/^([#b]?[0-7][',]?)(\.|\/|-*)$/);
    if(!pair&&!single) throw Error('音符 '+word);
    const durations=pair ? (pair[2]?[3,1]:[2,2]) : [single[2]==='.'?6:single[2]==='/'?2:4+4*single[2].length];
    durations.forEach((len,i)=>{
      const raw=pair?pair[i?3:1]:single[1];
      const num=Number(raw.match(/\d/)[0]), oct=raw.includes("'")?1:raw.includes(',')?-1:0;
      const acc=raw.includes('#')?1:raw.includes('b')?-1:0;
      const word=num&&!instruments(part)?lyrics.shift():'';
      if(word===undefined)throw Error('缺歌词 '+src);
      notes.push({num,oct,acc,at,len,word,part,flags:i===durations.length-1?flags:flags.includes('>')?'>':''});
      at+=len;
    });
  }
  return notes;
}
function readMass(source) {
  const songs=[];
  let song,section,meter,mark='',lines={},page;
  function flush() {
    if(!Object.keys(lines).length)return;
    const size=Object.values(lines)[0].length;
    for(let i=0;i<size;i++){
      const voices={};
      for(const [p,line] of Object.entries(lines)){
        if(line.length!==size)throw Error('声部小节数 '+section.title+' '+p);
        if(line[i].length)voices[p]=line[i];
      }
      const len=!section.bars.length&&song.sections.length===1&&['kyrie','gloria','credo'].includes(song.id)?4:{'4/4':16,'2/2':16,'2/4':8,'6/8':12}[meter];
      for(const [p,ns] of Object.entries(voices)){
        const n=ns[ns.length-1];
        if(n.at+n.len!==len)throw Error([section.title,section.bars.length+1,p,n.at+n.len,'应为',len].join(' '));
      }
      section.bars.push({voices,len,meter,page,mark:i===0?mark:''});
    }
    mark='';lines={};
  }
  for (const row of source.trim().split('\n').map(x=>x.trim()).filter(Boolean)){
    const p=row[0];
    if(!parts[p]||lines[p])flush();
    if(p==='#'){
      const [id,title,key,time,bpm,pages,style='']=row.slice(2).split(' ');
      song={id,title,key,time,bpm:+bpm,pages,style,sections:[]};
      songs.push(song);meter=time;
    } else if(p==='@'){
      page=+row.slice(1,4);
      section={page,title:row.slice(5),bars:[]};
      song.sections.push(section);
    } else if(p==='%')meter=row.slice(1);
    else if(p==='!')mark=row.slice(1);
    else if(p==='&')page=+row.slice(1);
    else {
      const [music,words='']=row.slice(1).split(':');
      const lyrics=words.match(/[\u4e00-\u9fff_][。，！、；]?/g)||[];
      lines[p]=music.split('|').map(bar=>parseBar(bar,lyrics,p));
      if(lyrics.length)throw Error('多余歌词 '+lyrics.join('')+' '+row);
    }
  }
  flush();
  for(const s of songs) {
    s.sections=s.sections.flatMap(a=>a.title.endsWith(' ×2')?[1,2].map(n=>({...a,title:a.title.slice(0,-3)+' · 第'+(n===1?'一':'二')+'遍',bars:JSON.parse(JSON.stringify(a.bars))})):[a]);
    s.bars=s.sections.flatMap((a,i)=>a.bars.map(b=>({...b,section:i})));
    s.parts=Object.keys(parts).filter(p=>s.bars.some(b=>b.voices[p]));
    let tick=0,rate=1,level=1;
    const last={};
    s.bars.forEach((bar,i)=>{
      bar.index=i;bar.start=tick;
      const a=s.sections[bar.section];
      if(!a.first){a.first=bar;a.start=tick}
      const mark=bar.mark||a.title;
      if(mark.endsWith('慢'))rate=.78;
      if(mark.endsWith('原速'))rate=1;
      if(mark==='稍快些')rate=1.12;
      if(mark==='pp')level=.6;
      if(mark.startsWith('渐强')){level=1.06;if(mark.includes('渐快'))rate=1.18}
      if(mark==='f')level=1.1;
      if(mark==='p')level=.73;
      if(mark==='mf'||a.title.startsWith('欢呼'))level=1;
      bar.rate=rate;bar.level=level;
      bar.notes=Object.values(bar.voices).flat();
      const fermata=bar.notes.find(n=>n.flags.includes('!'));
      bar.hold=fermata?fermata.at+fermata.len:0;
      for(const n of bar.notes) {
        n.tick=tick+n.at;n.end=n.tick+n.len;
        n.midi=n.num?(s.key==='A'?57:58)+[0,0,2,4,5,7,9,11][n.num]+12*n.oct+n.acc:0;
        const prev=last[n.part];
        if(prev?.flags.includes('~')){
          if(n.tick!==prev.end||prev.midi!==n.midi)throw Error('延音线 '+s.title+' '+i);
          n.tied=true;
        }
        if(n.word==='_'){
          if(!prev?.num||prev.end!==n.tick)throw Error('连音线 '+s.title+' '+i);
          prev.join=true;
        }
        last[n.part]=n;
      }
      tick+=bar.len;a.end=tick;
    });
    s.length=tick;
  }
  return songs;
}

// 同一小节内的各行共用横坐标。为短音、临时变音和歌词留出间距。
const label={一:'一部',二:'二部',三:'三部',男:'男声',女:'女声',合:'合唱',奏:'琴上',伴:'琴下'};
const stroke=(x,y,X,Y,w=1.25)=>`<path d="M${x} ${y}L${X} ${Y}" stroke="currentColor" stroke-width="${w}" fill="none"/>`;
const txt=(x,y,v,size=18,extra='')=>`<text x="${x}" y="${y}" font-size="${size}" ${extra}>${esc(v)}</text>`;
const dot=(x,y,r=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor"/>`;
const arc=(a,b,y,h=9)=>`<path d="M${a} ${y} Q${(a+b)/2} ${y-h*1.6} ${b} ${y}" stroke="currentColor" stroke-width="1.5" fill="none"/>`;
function spacingFor(bar,staff) {
  const widths=new Map();
  for(const n of bar.notes){
    const wide=n.len===3||n.len===6;
    const w=(n.word && n.word!=='_'?27:24)+(wide?5:0)+(n.acc?13:0)+(n.len>6&&staff?9:0);
    widths.set(n.at,Math.max(widths.get(n.at)||0,w));
    if(!staff)for(let t=4;t<n.len&&n.len>=8;t+=4)widths.set(n.at+t,Math.max(widths.get(n.at+t)||0,18));
  }
  let width=5;
  const x={};
  for(const t of [...widths.keys()].sort((a,b)=>a-b)){
    const w=widths.get(t);x[t]=width+w/2;width+=w;
  }
  return {bar,width:width+5,x};
}
function staffStart(x,y,key) {
  let out=path(0xE050,x,y-10);
  const sharps=key==='A';
  (sharps?[8,5,9]:[4,7]).forEach((step,i)=>{out+=path(sharps?0xE262:0xE260,x+31+i*10,y-5*step,9)});
  return out;
}
const rest4='M0 -15L7 -6L2 2L8 10Q-5 4 1 16Q-10 8 3 6L-3 -2L3 -8Z';
function staffNote(n,x,y,alter){
  if(!n.num)return n.len===2 ? `<path stroke="currentColor" stroke-width="1.8" fill="none" d="M${x-5} ${y-6}q5 5 10-2l-6 18"/>`+dot(x-5,y-6,3):`<path fill="currentColor" transform="translate(${x},${y})" d="${rest4}"/>`;
  let out='';
  for(let j=-2;j>=n.step;j-=2)out+=stroke(x-10,y+5*(n.step-j),x+10,y+5*(n.step-j));
  for(let j=10;j<=n.step;j+=2)out+=stroke(x-10,y+5*(n.step-j),x+10,y+5*(n.step-j));
  if(alter!==null)out+=path(0xe261+alter,x-19,y,9);
  if(n.len<8)out+=path(0xe0a4,x-5.9,y);
  else out+=`<ellipse transform="rotate(-18 ${x} ${y})" cx="${x}" cy="${y}" rx="${n.len===16?6.8:5.3}" ry="3.8" fill="var(--paper)" stroke="currentColor" stroke-width="2.3"/>`;
  if([3,6,12].includes(n.len))out+=dot(x+11,y-(n.step%2?0:4),1.8);
  return out;
}
function staffStems(ns,meter){
  let out='';
  for(let i=0;i<ns.length;i++){
    const n=ns[i];
    if(!n.num||n.len===16)continue;
    const beat=meter==='6/8'?6:4;
    const group=[n];
    while(n.len<4&&ns[i+1]?.num&&ns[i+1].len<4&&Math.floor(ns[i+1].at/beat)===Math.floor(n.at/beat))group.push(ns[++i]);
    const down=group.reduce((s,a)=>s+a.step,0)>=4*group.length;
    const dir=down?1:-1, sx=m=>m.x-dir*5.35;
    const yy=group.map(m=>m.y),end=(down?Math.max(...yy):Math.min(...yy))+dir*31;
    for(const m of group){
      out+=stroke(sx(m),m.y-dir,sx(m),end,1.35);
      if(m.len<4&&group.length===1)out+=path(down?0xe241:0xe240,sx(m),end);
      if(m.len===1)out+=stroke(sx(m),end-dir*7,sx(m)-10,end-dir*7,3.5);
    }
    if(group.length>1)out+=stroke(sx(n),end,sx(group[group.length-1]),end,4);
  }
  return out;
}
function numberNote(n,x,y,pos,meter,nextShort){
  const v=n.at,beat=meter==='6/8'?6:4;
  let out=txt(x,y+9,n.num,28,'font-weight="600" font-family="Arial,sans-serif"');
  if(n.oct)out+=dot(x,y+(n.oct>0?-18:21),2.3);
  if(n.acc)out+=path(n.acc===1?0xe262:0xe260,x-19,y-5,7.4);
  if(n.len===6||n.len===3)out+=dot(x+12,y+2);
  if(n.len<4){
    const next=v+n.len;
    out+=stroke(x-10,y+13,nextShort&&next%beat&&pos[next]?pos[next]-9:x+(n.len===3?15:10),y+13,1.7);
    if(n.len===1)out+=stroke(x-10,y+17,x+10,y+17,1.6);
  }
  for(let t=4;t<n.len&&n.len>=8;t+=4)out+=stroke(pos[v+t]-7,y+1,pos[v+t]+7,y+1,2);
  return out;
}
function drawSystem(s,row,width,staff,prefix,showMeter) {
  const first=row[0].bar;
  const pList=s.parts.filter(p=>row.some(r=>r.bar.voices[p]));
  // 歌词与起音位置都相同才合排，错开进入的声部各自对字。
  const lyrics=pList.map(p=>row.flatMap(r=>r.bar.voices[p]||[])
    .filter(n=>n.word && n.word!=='_').map(n=>n.tick+n.word).join('/'));
  const shared=lyrics.length>1 && lyrics[0] && lyrics.every(line=>line===lyrics[0]);
  const pad=row.some(r=>r.bar.mark)?22:2;
  const heights=lyrics.map((line,i)=>(staff?92:50)+(line&&(!shared||i===0)?29:0));
  const height=heights.reduce((sum,h)=>sum+h,pad+4), left=prefix+(showMeter?27:0);
  let out='',cursor=left;
  const scale=(width-left-6)/row.reduce((v,b)=>v+b.width,0);
  for(const r of row){
    r.l=cursor;cursor+=r.width*scale;r.r=cursor;
    r.pos=Object.fromEntries(Object.entries(r.x).map(([k,v])=>[k,r.l+v*scale]));
    out+=`<rect class="bar-bg" data-measure="${r.bar.index}" x="${r.l}" y="${pad}" rx="2" width="${r.r-r.l}" height="${height-pad}"/>`;
    if(r.bar.mark)out+=txt(Math.min(width-60,r.l+38),18,r.bar.mark,19,'class="direction"');
  }
  let top=pad;
  pList.forEach((part,k)=>{
    const rowH=heights[k], y=top+(staff?46:30),ly=top+rowH-7;
    out+=`<g class="lane" data-part="${part}">`+txt(23,y+6,label[part],20,'class="part-label"');
    if(staff){
      for(let j=-2;j<=2;j++)out+=stroke(49,y+j*10,cursor,y+j*10,1.1);
      out+=staffStart(51,y+20,s.key);
    }
    if(showMeter){
      const [a,b]=first.meter.split('/');
      out+=txt(prefix+12,y-2,a,19,'font-weight="700"')+txt(prefix+12,y+17,b,19,'font-weight="700"');
      if(!staff)out+=stroke(prefix+4,y+1,prefix+20,y+1);
    }
    const seq=[];
    for(const {bar,l,r,pos} of row){
      const ns=bar.voices[part]||[],alterations={};
      const extent=staff?20:15;
      out+=stroke(r,y-extent,r,y+extent);
      if(bar.index===s.bars.length-1)out+=stroke(r+4,y-extent,r+4,y+extent,3.2);
      if(!ns.length){
        if(staff)out+=`<rect x="${(l+r)/2-7}" y="${y-10}" width="14" height="5" fill="currentColor"/>`;
        else for(let t=0;t<bar.len;t+=4)out+=txt(pos[t]??l+(r-l)*(t+2)/bar.len,y+8,'0',25);
      }
      for(const [idx,n] of ns.entries()){
        const next=ns[idx+1];
        n.x=pos[n.at];n.step=n.num?n.num-1+n.oct*7-(s.key==='A'?4:3):4;
        n.y=staff?y+(4-n.step)*5:y;
        const base=s.key==='A'?([3,6,7].includes(n.num)?1:0):([1,4].includes(n.num)?-1:0);
        const altered=base+n.acc,acc=altered===(alterations[n.step]??base)?null:altered;
        alterations[n.step]=altered;
        const glyph=staff?staffNote(n,n.x,n.y,acc):numberNote(n,n.x,y,pos,bar.meter,next?.len<4);
        const word=n.word&&n.word!=='_'?n.word:'';
        const markY=staff?top+12:y-24;
        const sym=n.flags.includes('!')?arc(n.x-9,n.x+9,markY,10)+dot(n.x,markY-2):n.flags.includes('>')?txt(n.x,markY+3,'>',17):n.flags.includes('o')?txt(n.x,markY+3,'∿',20):'';
        const caption=label[part]+'，第 '+(bar.index+1)+' 小节，'+word+(n.num?n.num:'休止');
        out+=`<g class="tone" data-tick="${n.tick}" data-end="${n.end}" role="button" tabindex="0" aria-label="${caption}"><rect class="spot" x="${n.x-15}" y="${top+4}" width="30" height="${rowH-5}" rx="3"/>`+glyph+sym;
        if(n.flags.includes('v'))out+=txt(n.x+13,markY+6,'∨',15);
        if(word&&(!shared||k===0)){
          const attr=shared?'class="shared"':'';
          out+=txt(n.x,ly,word[0],24,attr);
          if(word.length>1)out+=txt(n.x+14,ly,word[1],13,attr);
        }
        const right=next?(n.x+pos[next.at])/2:r;
        const hitLeft=idx?(n.x+ns[idx-1].x)/2:l;
        out+=`<rect x="${hitLeft}" width="${right-hitLeft}" y="${top}" height="${rowH}" fill="transparent"/></g>`;seq.push(n);
      }
      if(staff)out+=staffStems(ns,bar.meter);
    }
    // 延音与一字多音的连线可跨小节、跨行。
    const arcY=staff?top+17:y-23;
    if(seq[0]?.tied)out+=arc(left,seq[0].x,arcY,5);
    for(let i=0;i<seq.length;i++){
      const n=seq[i];
      if(n.flags.includes('~')){
        out+=arc(n.x,seq[i+1]?.x??cursor,arcY,7);
        continue;
      }
      const incoming=i===0&&n.word==='_'&&!n.tied;
      if(!incoming&&!n.join)continue;
      const a=incoming?left:n.x;
      let b=n.x;
      while(seq[i].join&&!seq[i].flags.includes('~')){
        if(!seq[i+1]){b=cursor;break}
        b=seq[++i].x;
      }
      if(b>a)out+=arc(a,b,arcY,Math.min(10,(b-a)*.19));
    }
    out+='</g>';
    top+=rowH;
  });
  return `<svg class="system" viewBox="0 0 ${width} ${height}" aria-label="第 ${first.index+1} 小节起">${out}</svg>`;
}
function drawScore(s,staff,size) {
  const target=size/clamp(.65+(size-310)/3700,.65,.76);
  const prefix=staff?(s.key==='A'?116:106):51;
  let html='';
  for(const [i,a] of s.sections.entries()){
    const page=a.page+(a.bars[a.bars.length-1].page===a.page?'':'–'+a.bars[a.bars.length-1].page);
    html+=`<section class="passage" data-section="${i}"><h2>${i+1}　${esc(a.title)}<small>第 ${page} 页</small></h2>`;
    const list=s.bars.slice(a.first.index,a.first.index+a.bars.length).map(b=>spacingFor(b,staff));
    while(list.length){
      const row=[list.shift()], first=row[0].bar;
      const showMeter=first.meter!==s.bars[first.index-1]?.meter;
      const margin=prefix+(showMeter?27:0)+6;
      let w=margin+row[0].width;
      while(list.length&&w+list[0].width<=target&&list[0].bar.meter===first.meter&&!list[0].bar.mark){
        w+=list[0].width;row.push(list.shift());
      }
      if(row.length>=3&&list.length===1&&list[0].bar.meter===first.meter&&!list[0].bar.mark)list.unshift(row.pop());
      html+=drawSystem(s,row,Math.max(target,margin+row[0].width*.95),staff,prefix,showMeter);
    }
    html+='</section>';
  }
  $('systems').innerHTML=html;
}

// 分声部播放时保留小节内的休止。只跳过所选各声部整小节都休止的地方。
function sequence(s,selected,from,until,pace,skip){
  const notes=[],timeline=[],last={};
  let seconds=0;
  for(const b of s.bars){
    const end=b.start+b.len;
    if(end<=from||b.start>=until)continue;
    const ns=b.notes.filter(n=>n.num&&selected.has(n.part));
    if(skip&&!ns.length)continue;
    const dt=15/(s.bpm*b.rate*pace);
    const a=Math.max(b.start,from),z=Math.min(end,until);
    const hold=b.start+b.hold;
    const extra=b.hold&&a<hold&&hold<=z?dt*4:0;
    const time=t=>seconds+dt*(t-a)+(t>=hold?extra:0);
    timeline.push({a,z,dt,start:seconds,end:time(z),hold,extra});
    for(const n of ns){
      if(n.end<=a||n.tick>=z)continue;
      const prev=last[n.part];
      if(n.tied&&prev&&prev.until===n.tick){
        prev.end=time(Math.min(z,n.end));prev.until=n.end;
      }else{
        const ev={midi:n.midi,start:time(Math.max(a,n.tick)),end:time(Math.min(z,n.end)),until:n.end,part:n.part,
          level:b.level*(n.flags.includes('>')?1.17:1)*(instruments(n.part)&&ns.some(x=>!instruments(x.part))?.64:1)};
        notes.push(ev);last[n.part]=ev;
      }
    }
    seconds=time(z);
  }
  notes.sort((a,b)=>a.start-b.start);
  return {notes,timeline,seconds};
}
function tickAt(plan,sec) {
  const b=plan.timeline.find(t=>t.end>sec)||plan.timeline[plan.timeline.length-1];
  let t=b.a+Math.max(0,sec-b.start)/b.dt;
  if(b.extra&&t>=b.hold)t=Math.max(b.hold-.001,t-b.extra/b.dt);
  return Math.min(t,b.z);
}
let run=null,loading=false;
function haltMusic(){
  if(run){
    position=tickAt(run.plan,context.currentTime-run.at);
    clearInterval(run.interval);cancelAnimationFrame(run.frame);
  }
  run=null;loading=false;token++;stopNodes();
  $('mass-play').textContent='▶ 播放';
}
async function startMusic() {
  const mine=++token;
  const sec=sectionAt(position);
  const until=loop?sec.end:current.length;
  const begin=loop?sec.start:0;
  const start=position>=until-.001?begin:position;
  const planFrom=t=>sequence(current,enabled,t,until,+$('pace').value,$('skip-silence').checked);
  let plan=planFrom(start);
  if(!plan.notes.length&&start>begin)plan=planFrom(begin);
  if(!plan.notes.length){
    showProblem('本段没有所选声部。请换一段或选择其他声部。');return;
  }
  $('mass-error').hidden=true;
  loading=true;$('mass-play').textContent='准备中';
  try {
    const sound=await audioReady($('mass-sound').value,+$('mass-volume').value);
    if(token!==mine)return;
    loading=false;
    const out=outputBus(),gains=new Map();
    const volume=enabled.size===1?1:enabled.size===2?.75:.62;
    let cursor=0;
    run={plan,at:context.currentTime+.09};
    function schedule() {
      if(token!==mine)return;
      // 短窗口排程限制管风琴采样占用的内存，起音时间由音频时钟决定。
      while(cursor<plan.notes.length&&run.at+plan.notes[cursor].start<context.currentTime+6){
        const e=plan.notes[cursor++];
        const level=e.level*volume;
        if(!gains.has(level)){
          const gain=context.createGain();gain.gain.value=level;gain.connect(out);gains.set(level,gain);
        }
        const when=run.at+e.start,duration=Math.round((e.end-e.start)*10000)/10000;
        if(when+duration>context.currentTime)nodes.push(makeVoice(context,gains.get(level),e.midi,when,duration,sound));
        if(organNoteCache.size>28)organNoteCache.delete(organNoteCache.keys().next().value);
      }
    }
    function tick(){
      if(token!==mine)return;
      const elapsed=context.currentTime-run.at;
      if(elapsed>=plan.seconds){
        haltMusic();position=loop?begin:until;syncView();
        if(loop)startMusic();else $('mass-play').textContent='▶ 重播';
        return;
      }
      position=tickAt(plan,elapsed);syncView();
      run.frame=requestAnimationFrame(tick);
    }
    schedule();run.interval=setInterval(schedule,400);
    $('mass-play').textContent='Ⅱ 暂停';tick();
  }catch(err){
    if(token!==mine)return;
    haltMusic();showProblem('音频载入失败，请在设置中改选钢琴或纯音。');
    console.error(err);
  }
}

const scores=readMass("# kyrie 垂怜曲 ♭B 4/4 76 133–134\n@133 前奏\n奏 5 | 5'. 4'/ 3'1' 2'7 | 1'. 6/ 5 1' | 5. 4/ 31 27, | 11 23 45 67\n伴 0 | 3'. 2'/ 1'7 65 | 4- 2 3 | 2- 16, 7,5, | 15, 6,7, 13 45\n\n@133 上主，求你垂怜\n一 1'--- | 5-- 6.6 | 5- #4- | 5-- 5 : 上 主，求你 垂_ 怜，上\n二 0 0 5- | 1 3 2 4.4 | 3 2 2 6, | 2-- 0 : 上 __主，求你 垂_怜垂 怜，\n一 1'-- 71' | 7- 6 #5 | 6-- 5.4 | 3-- 2 : 主，求你 垂__ 怜，求你 垂_\n二 0 5 5-~ | 5 5.4 3 2 | 3-- 2.2 | 1-- 7, : 上主， _求你垂_ 怜，求你 垂_\n\n@133 基督，求你垂怜\n一 1-- 4 | 4-- 5.5 | 4- 5- | 3-- 6 : 怜。基 督，求你 垂_ 怜。基\n二 1-- 0 | 0 6 6-~ | 6 6.6 2' 1' | 7 6 5 0 : 怜。 基督， _求你垂_ __怜。\n奏 13 5b7 6 4 | | |\n一 6-- 7.7 | 6- 5 #4 | 5-- 5.4 | 3-- 2 : 督，求你 垂__ 怜，求你 垂_\n二 0 4 4-~ | 4 4.4 3 2 | 2 3 2- | 1-- 7, : 基督， _求你垂_ 怜垂怜 垂_\n&134\n一 1-- 0 : 怜。\n二 1-- 0 : 怜。\n奏 0 0 0 5\n\n@134 间奏\n奏 5'. 4'/ 3'1' 2'7 | 1'. 6/ 5 1' | 5. 4/ 31 27, | 1- 15, 6,7,\n\n@134 上主，求你垂怜\n一 1- 4 6 | 1'-- 7.1' | 7- 6 #5 | 6-- 5 : 上__ 主，求你 垂__ 怜，上\n二 0 0 0 0 | 0 1' 5-~ | 5 #4.4 3 2 | 2 6, 2- : 上主， _求你垂_ 怜垂怜。\n%2/4\n一 3 1' | 5 6 | 4 3.2 : 主，上 主，上 主，上_\n二 0 5 | 3 1' | 5 6 : 上 主，上 主，上\n%4/4\n一 2-- 5.5 | 4- 5 6 | 5-- 5 : 主，求你 垂__ 怜。上\n二 4 34 5- | 66 66 1'1' 1'1' | 7 6 5 0 : 主上_主， 求你垂怜，求你垂怜 垂_怜。\n\n@134 上主，上主 · 结尾\n%2/4\n一 3 1' | 5 6 | 4 3.2 : 主，上 主，上 主，上_\n二 0 5 | 3 1' | 5 6 : 上 主，上 主，上\n%4/4\n一 2-- 5.5 | 2'--- | 1'- 7- : 主，求你 垂 __\n二 4-- 2.2 | 5--- | 4--- : 主，求你 垂 _\n三 | 4--- | 2--- : 垂_\n一 1'---~ | 1'---~ | 1'--- : 怜。__\n二 3---~ | 3---~ | 3--- : 怜。__\n三 1---~ | 1---~ | 1--- : 怜。__\n奏 5'4' 3'1' 2'7 1'6 | 5'4' 3'2' 1' 5 | 1'---\n\n# gloria 光荣颂 ♭B 4/4 88 135–137 中速、庄严、颂扬地\n@135 前奏\n奏 5 | 5'- 4' 3' | 2'-- 1'2' | 3'. 3'/ 2'o 1'7 | 1'---\n伴 | 3'- 2' 1' | 7-- 67 | 1'. 1'/ 76 54 | 3---\n\n@135 天主在天受光荣\n一 1'- 5 1'2' | 3'- 4' 3' | 2'-- 1'7 | 6. 7/ 1' 2' : 天主在_ 天受光 荣，主_ 爱的人在\n二 3. 4/ 5 67 | 1'- 2' 1' | 7-- 5 | #4. 5/ 6 7 : 天_主在_ 天受光 荣，主 爱的人在\n一 1'- 7 6 | 5--- : 世享平 安，\n二 6- 5 #4 | 5--- : 世享平 安，\n\n@135 主啊，天主啊\n一 1'- 5 1'2' | 3'- 1' 71' | 2'/ 2' 1'/ 7 6 | 1'/ 7 6/ 5 4o : 主啊天_ 主啊！你是 天上的君王，天上的君_\n二 3. 4/ 5 67 | 1'- 5 56 | 7/ 7 6/ 5 4 | 5/ 5 4/ 3 2 : 主_啊天_ 主啊！你是 天上的君王，天上的君_\n一 3-- 0 | 0 0 0 0 | 0 7 7-~ | 7 1' 1'- : 王。 天主 _圣父\n二 1-- 12 | 3. 3/ 55 43 | 2-- 23 | 4. 5/ 6- : 王。全_ 能的天主圣_ 父，我们 为了你\n一 1'/ 7 6/ 5 7 | 1'/ 1' 5/ 6/ 6 4/ : 无上的光荣，赞美你、称颂你、\n二 6/ 5 #4/ 5 5 | 5/ 5 3/ 4/ 4 2/ : 无上的光荣，赞美你、称颂你、\n一 5/ 5 3/ 4.3 2 | 12 34 56 72' | 1'- 7- | 1'-- 0 : 朝拜你、显扬你、感_______ 谢_ 你。\n二 3/ 3 1/ 2.1 7, | 17, 12 34 56 | 5--- | 3--- : 朝拜你、显扬你、感_______ 谢 你。\n奏 | | | 0 0 0 5\n\n@136 间奏\n奏 5'- 4' 3' | 2'-- 1'2' | 3'. 3'/ 2'o 1'7 | 1'3 45 65 67\n\n@136 主啊，耶稣基督\n一 1'- 5 1'2' | 3' 3' 4'. 3'/ | 2'-- 1'7 | 6-- 2' : 主啊耶稣 基督独生 子，主_ 啊，天\n二 3. 4/ 5 67 | 1' 1' 2'. 1'/ | 7-- 0 | 0 1'7 6- : 主_啊耶稣 基督独生 子，主_啊，\n一 5-- 1' | 5. 4/ 3 1 | 2. 3/ 4 6 : 主，天 主的羔羊 圣父之_\n二 0 7 5- | 0 0 0 0 | 0 0 0 0 : 天主\n\n@136 除免世罪者\n一 5-- 0 : 子，\n二 0 0 0 54 : 除免\n一 0 0 0 0 | 0 0 0 0 | #5. 6/ 7 7 | 1'. 1'/ 7 6 : 垂怜我们。除免世罪\n二 3 3 3 55 | #4. 5/ 6 6 | 0 0 0 0 | 5. 5/ 5 4 : 世罪者，求你 垂怜我们。除免世罪\n一 3--- | 6. 5/ 4 3 | 2-- 12 | 3- #4 6 | 5- 5- : 者，求你俯_ 听、俯听 我们的 祈祷。\n二 3--- | 2. 2/ 2 1 | 7,-- 17, | 1- 2 3 | 2- 2- : 者，求你俯_ 听、俯听 我们的 祈祷。\n\n@136 坐在圣父之右者\n一 6. 7/ 1' 6 | 5 4 3 22 | 1. 2/ 3 3 | 5.4 3 2- : 坐在圣父 之右者，求你 垂怜我们 垂怜我们；\n二 3. 4/ 5 4 | 3 2 1 22 | 1. 7,/ 1 1 | 2.1 7,1 2- : 坐在圣父 之右者，求你 垂怜我们 垂怜我_们；\n一 1'. 1'/ 7 6 | 5. 5/ 6 3 | 0/ 5 5/ 7 1' | 2'-- 55 : 因为只有 你是圣的，只有你是 主，只有\n二 6. 6/ 5 43 | 2. 2/ 3 1 | 0/ 2 2/ 5 6 | 7-- 55 : 因为只有_ 你是圣的，只有你是 主，只有\n&137\n一 3'. 3'/ 2' 1' | 6 #5 6- : 你是至高 无上的。\n二 1'. 1'/ 5 5 | 4 3 2- : 你是至高 无上的。\n\n@137 耶稣基督 · 慢\n一 5. 5/ 4 5 | 3--- : 耶稣基_ 督，\n二 2. 2/ 2- | 3--- : 耶稣基 督，\n\n@137 你和圣神 · 原速\n一 6. 4/ 3 2 | 12 34 5 67 | 1'- 1' 55 | 2'. 2'/ 1' 2'2' | 3'- 3'- : 你和圣神 同享天主圣父的 光荣，同享 天主圣父的 光荣，\n二 0 0 0 0 | 0 0 12 34 | 5 6.7 1'- | 7 55 6. 7/ | 1' 7.6 5 5 : 同享天主 圣父的光 荣，同享天主 圣父的光荣，\n一 4'> 3'> 2'> 1'> | 7 6.6 5 #4 : 同享天主 圣父的光荣。\n二 5> 1'> 7> 6> | 5 4.4 3 2 : 同享天主 圣父的光荣。\n\n@137 阿门\n一 5- 7 1' | 2'-- 1'2' | 3'--- : 阿__ 门。阿_ 门。\n二 2- 5 6 | 7-- 1' | 5-- #4 : 阿__ 门。阿 门。_\n!渐强至 ff\n一 5'- 4' 3' | 2'- 7- | 1'---~ | 1'--- : 阿__ __ 门。_\n二 5--- | 4-- 2 | 1---~ | 1--- : 阿 __ 门。_\n\n# credo 信经 ♭B 2/2 108 138–141 宽阔、雄伟\n@138 前奏\n奏 5 | 5'---~ | 5' 6' 5' 4' | 3'-- 4' | 5'- 5- | 4'-- 3' | 2'- 1'. 7/ | 1'---~ | 1'---\n伴 5 | 3'---~ | 3' 4' 3' 2' | 1'-- 2' | 3'- 5- | 2'-- 1' | 7 6 5. 4/ | 3---~ | 3---\n\n@138 我信全能的天主父\n一 3'--- | 3'--- | 1'--- | 5--- | 1'- 1'. 1'/ | 2'- 2'- | 3'---~ | 3'--- : 我 信 全 能 全能的 天主 父，_\n二 1'--- | 1'--- | 5--- | 3--- | 5- 5. 5/ | 6- 7- | 1'---~ | 1'--- : 我 信 全 能 全能的 天主 父，_\n一 4' 4'- 3' | 2'--- | 1'-- 7 | 6- 7. 1'/ | 2'- 3'. 3'/ | 7- 6- : 天地万 物 创造 者，天地 万物的 创造\n二 1' 1'- 7 | 6--- | 5-- 5 | #4- 5. 5/ | #4- 6. 6/ | 5- #4- : 天地万 物 创造 者，天地 万物的 创造\n一 5---~ : 者，\n二 5---~ : 者，\n\n@138 我信圣父的唯一子\n一 5- 3- : _我\n二 5- 1- : _我\n一 6---~ | 6- 3 3 | 6- 1'. 1'/ | 7- 6- | 3---~ | 3--- : 信，_我信 圣父的 唯一 子，_\n二 4---~ | 4- 1 1 | 4- 6. 6/ | 5- 4- | 3---~ | 3--- : 信，_我信 圣父的 唯一 子，_\n一 5 5- 5 | 2'--- | 2' 1'- 7 | 6--- | 5 5- 5 : 我们的 主，耶稣基 督，我们的\n二 2 2- 2 | 5- 7- | 6 5- 5 | 2--- | 2 2- 2 : 我们的 主，_ 耶稣基 督，我们的\n&139\n一 3'--- | 2'-- 2' | 1'- 7- | 1'---~ | 1'--- : 主 耶稣 基_ 督。_\n二 3 5 1'- | 7-- 7 | 5- 5 #4 | 5---~ | 5--- : 主__ 耶稣 基__ 督。_\n奏 | | | | 0 0 5-\n\n@139 间奏\n奏 5'---~ | 5' 6' 5' 4'\n伴 1'---~ | 1' 5 3 4\n\n@139 女声 · 我信他因圣神降孕\n!稍快些\n奏 3'-- 4' | 5'- 5- | 4'-- 3' | 2'- 1'. 7/\n女 5- 5- | 3'- 1'- | 7-- 1' | 4 6 6- : 我信 他因 圣神 降_孕，\n女 2- 2 2 | 2'. 1'/ 7- | 6- 7 1' | 5--- : 由童贞 玛利亚 诞__ 生。\n\n@139 男声 · 我信他在比拉多执政时\n男 3- #4- | 5- 2- | 3 3 #4- | 5 5- 5 | #4- 2- | 2---! : 我信 他在 比拉多 执政时 蒙_ 难\n!慢\n男 2' 2'- 2' | 1' 1' 7- | 6---~ | 6--- : 被钉在 十字架 上，_\n\n@139 男声、女声 · 死而安葬\n!回原速\n男 5-- 4 | 3. 1/ 2- | 1---~ | 1--- : 死而 安__ 葬_\n女 | | 5-- 4 | 3. 1/ 2- : 死而 安__\n&139\n奏 5'-- 4' | 3'. 1'/ 2'- | 1'--- | 1'--- | 1' 2' 3' 4'\n女 1--- | 0 0 0 0 | 0 0 0 0 | 0 0 0 0 | 0 0 0 0 : 葬。\n\n@139 男声 · 我信他下降阴府\n男 5--- | 4- 3- | 2---~ | 2---v | 2-- 2 | 1- 2- | 3---~ | 3---v : 我 信_ 他 _ 下降 阴_ 府 _\n男 4--- | 3- 4- | 5--- | 6- 7- | 1'--- | 7- 6- | 5---~ | 5---v : 第 三日 从 死中 复 __ 活。_\n\n@139 女声 · 我信他升了天\n女 5--- | 5--- : 我信\n&140\n女 3'---~ | 3'--- | 2'--- | 2'--- | 7--- | 1'- 7- : 他 _ 升 了 天，坐_\n女 6--- | 5- 4- | 3-v 5 5 | 6. 6/ 7. 1'/ | 7- 6- | 5---~ | 5--- : 在 全_ 能，坐在 全能父的 右_ 边，_\n\n@140 合唱 · 我信他从天降来\n合 4- 1- | 6--- | 5. 6/ 5 4 | 3--- | 1'--> 1'> | 1'> 1'> 5> 6> : 我信 他 从天降_ 来 审判 生者死者。\n\n@140 合唱 · 我信圣神\n合 4- 3. 4/ | 5- 1'- | 6. 7/ 1'. 6/ | 5 5 3- : 我信_ 圣神。我信圣而 公教会，\n合 6- 4. 3/ | 5- 2- | 5 #45 6 7 | 5---~ | 5--- : 诸圣的 相通，诸圣的相_ 通。_\n\n@140 我信罪过的赦免\n!稍快些\n一 5--- | 1'--- | 1' 1'- 1' | 5- 3- | 5--- | 2'--- | 2' 2'- 1' | 1'- 5- : 我 信 罪过的 赦免。 我 信 肉身的 复活。\n二 3--- | 3--- | 4 4- 4 | 3- 1- | 2--- | 5- 7- | 7 7- 7 | 5- 2- : 我 信 罪过的 赦免。 我 信_ 肉身的 复活。\n\n@140 我信永恒的生命\n一 5--- | 3'--- : 我信\n二 3--- | 5- 1'- : 我信_\n!pp\n一 4' 4'- 4' | 3'--- | 2'--!v 55 : 永恒的 生 命。我信\n二 5 5- 5 | 3 5 1'- | 7--!v 55 : 永恒的 生__ 命。我信\n!渐强、渐快\n一 5 #45> 6> 6> | 6> #56> 7> 7> | 7> 67> 1'> 1'> : 永恒的生命，永恒的生命，永恒的生命，\n二 2 22 3 3 | 4 34 5 5 | 5 #45 6 6 : 永恒的生命，永恒的生命，永恒的生命，\n&141\n一 1'> 71'> 2'> 2'>v : 永恒的生命，\n二 6 #56 7 7 : 永恒的生命，\n一 1' 1'- 2' | 3'- #4'- | 5'---~ | 5'--- : 永恒的 生_ 命。_\n二 6 6- 7 | 1'- 2'- | 3'---~ | 3'--- : 永恒的 生_ 命。_\n\n@141 阿们\n%6/8\n一 5/ 6/ 7/ 1'/ 2'/ 3'/ | 5'/ 4'/ 3'/ 2'/ 1'/ 7/ | 1'/ 0/ 2'/ 3'.! | 2'. 2' 7/ | 1'.~ 1'.~ | 1'.~ 1'/ 0/ 0/ : 阿_____ ______ 们阿们 阿__ 们___\n二 3/ 4/ 5/ 6/ 7/ 1'/ | 3'/ 2'/ 1'/ 7/ 6/ 5/ | 6/ 0/ 2'/ 1'.! | 7. 7 5/ | 5.~ 5.~ | 5.~ 5/ 0/ 0/ : 阿_____ ______ 们阿们 阿__ 们___\n三 | | | 5. 5 2/ | 3.~ 3.~ | 3.~ 3/ 0/ 0/ : 阿__ 们___\n\n# sanctus 圣圣圣 A 4/4 84 142–143\n@142 前奏\n奏 3'- 1' 5 | 6-- 5.4 | 3. 4/ 5 67 | 1'5 67 1'7 1'2'\n伴 5- 3- | 4-- 3.2 | 1. 2/ 3 45 | 43 45 65 67\n\n@142 圣，圣，圣\n!f\n一 3'- 1' 5 | 6-- 54 | 3. 4/ 5 67 | 1'--- : 圣__ 圣！__ 圣____ 圣！\n二 5- 3- | 4-- 32 | 1. 2/ 3 45 | 3--- : 圣_ 圣！__ 圣____ 圣！\n\n@142 上主啊，万有的天主\n一 5 3- 4 : 上主啊，\n二 0 0 0 0\n!p\n一 5- 5- | 6 6- 1' | 5- 3v 55 : 上主 万有的 天主，你的\n二 1' 1'- 7 | 1'- 1'- | 7 7- 1' : 上主啊，上主 万有的\n一 6. 6/ 7.1' 2' | 2'-- 2'3' : 光荣充满天 地，啊_\n二 2'- 5. 6/ | 4.4 4 4 6 : 天主啊 充满天地，_\n\n@142 欢呼之声，响彻云霄\n一 4'. 4'/ 4'/ 4'. | 3'. 3'/ 3'/ 3'. : 欢呼之声，响彻云霄\n二 5. 5/ 5/ 5. | 1'. 1'/ 1'/ 1'. : 欢呼之声，响彻云霄\n&143\n一 5.5 66 7.7 1'1' : 响彻云霄响彻云霄，\n二 5.3 44 5.5 66 : 响彻云霄响彻云霄，\n\n@143 奉上主名而来的\n一 2'.2' 1'2' 3' 2' : 响彻云_霄，奉\n二 7.7 1'7 6 0 : 响彻云_霄，\n一 2'. 2'/ 7- | 1'. 7/ 6 5 | 5 6 7 1' | 2' 3' 4' 5' : 上主名 而_来的，当受赞美，当受赞美，\n二 0 0 0 0 | 0 0 0 0 | 5 #4 5 6 | 7 1' 2' 3' : 当受赞美，当受赞美，\n\n@143 欢呼之声 · 结尾\n一 4'.> 4'/> 4'/> 4'.> | 3'.> 3'/> 3'/> 3'.> | 5.5 66 7.7 1'1' | 2'.2' 1'2' 3'v 2'2' : 欢呼之声，响彻云霄 响彻云霄响彻云霄 响彻云_霄，响彻\n二 5.> 5/> 5/> 5.> | 1'.> 1'/> 1'/> 1'.> | 5.3 44 5.5 66 | 7.7 1'7 6v 55 : 欢呼之声，响彻云霄 响彻云霄响彻云霄 响彻云_霄，响彻\n!渐强至 fff\n一 3'- #4'- | 5'---~ | 5'--- : 云_ 霄。_\n二 7- 7 6 | 7---~ | 7--- : 云__ 霄。_\n三 5- 2 #4 | 5---~ | 5--- : 云__ 霄。_\n\n# agnus 羔羊颂 ♭B 4/4 70 144–145 轻柔而宁静地\n@144 前奏\n!mf\n奏 5'- 4'- | 3'- 2'. 5/ | 5'.4' 3'2' 1'7 1'2' | 3'.2' 1'7 1'-\n伴 3'- 2'- | 1'- 7. 5/ | 3'.2' 1'7 65 67 | 1'.6 54 3-\n\n@144 求你垂怜我们 · 第一次\n一 5. 5/ 1' 1'1' | 2'.2' 1'2' 3'- | 4'. 4'/ 3' 1' | 3'- 2'- : 除免世罪的 天主羔_羊，求你垂怜 我们。\n二 3. 3/ 5 55 | 6.6 6 6- | 1'. 1'/ 1' 67 | 1'- 7- : 除免世罪的 天主羔羊，求你垂怜_ 我们。\n三 1. 1/ 3 33 | 4.4 45 3- | 6. 6/ 6 4 | 5- 5- : 除免世罪的 天主羔_羊，求你垂怜 我们。\n\n@144 求你垂怜我们 · 第二次\n一 5. 5/ 1' 1'1' | 2'.2' 1'2' 3'- | 4'. 4'/ 3' 2' | 1' 7 1'- : 除免世罪的 天主羔_羊，求你垂怜 我_们。\n二 3. 3/ 5 55 | 6.6 6 6- | 1'. 1'/ 1' 76 | 5- 5- : 除免世罪的 天主羔羊，求你垂怜_ 我们。\n三 1. 1/ 3 33 | 4.4 45 3- | 6. 6/ 5 4 | 3- 3 #4 : 除免世罪的 天主羔_羊，求你垂怜 我们。_\n\n@144 求你赐给我们平安 ×2\n一 5'- 4'- | 3'- 2'. 5/ | 5'- 4'- | 3'- 2'- : 除免 世罪的 天主 羔羊，\n二 2'- 2'- | 1'- 5. 5/ | 3'- 2'- | 1'- 5- : 除免 世罪的 天主 羔羊，\n三 5 7 7- | 5- 2. 2/ | 5 7 7- | 5- 2- : 除_免 世罪的 天_主 羔羊，\n&145\n一 5.5 1'1' 2' 1'2' | 3'- 3'- | 4'.4' 4'4' 3'2' 1'7 | 1'- 2'- : 求你赐给我们_ 平安，求你赐给我_们_ 平安。\n二 3.3 55 6 67 | 1'- 1'- | 2'.2' 2'2' 1'7 6 | 5- 2- : 求你赐给我们_ 平安，求你赐给我_们 平安。\n三 1.1 33 #4 6 | 5- 5- | 5.5 55 5 4 | 3 21 5- : 求你赐给我们 平安，求你赐给我们 平__安。\n\n@145 求你赐给我们平安 · 结尾\n一 5'.5' 5'4' 3' 2' | 1'- 7- | 1'---~ | 1'--- : 求你赐给我们 平_ 安。_\n二 2'.2' 2'1' 7 6 | 5- 4- | 3---~ | 3--- : 求你赐给我们 平_ 安。_\n三 7.7 76 5 43 | 2--- | 1---~ | 1--- : 求你赐给我们_ 平 安。_\n");
const prefsKey='tianyin-practice-1';
let pref={};
try{
  pref=JSON.parse(localStorage.getItem(prefsKey))||{};
  if('zoom-score' in pref){
    delete pref['zoom-score'];
    localStorage.setItem(prefsKey,JSON.stringify(pref));
  }
}catch{}
const options=['pace','mass-sound','mass-volume','follow','skip-silence'];
let current=null,position=0,enabled=new Set(),staff=pref.staff===true,loop=false;
pref['mass-sound']=preferredSound(pref['mass-sound'],pref.soundChosen);
for(const key of options){
  const el=$(key);
  if(pref[key]!=null)el[el.type==='checkbox'?'checked':'value']=pref[key];
}
function remember(){
  pref.soundChosen=true;
  pref.staff=staff;
  if(current)pref[current.id]=[...enabled];
  for(const key of options){
    const el=$(key);pref[key]=el.type==='checkbox'?el.checked:el.value;
  }
  try{localStorage.setItem(prefsKey,JSON.stringify(pref))}catch{}
}
const sectionAt=t=>current.sections.find(s=>s.end>t)||current.sections[ns.length-1];
const showProblem=message=>{$('mass-error').textContent=message;$('mass-error').hidden=false};
const pressed=(el,on)=>el.setAttribute('aria-pressed',String(on));
const paper=$('paper');
let barElements=[],toneElements=[],prevBar=null,prevTick=-1,lastWidth=0;
function renderMass(){
  if(!current)return;
  pressed($('numeric'),!staff);pressed($('western'),staff);
  lastWidth=$('systems').clientWidth;
  drawScore(current,staff,lastWidth);
  barElements=[...$('systems').querySelectorAll('[data-measure]')];
  toneElements=[];
  prevBar=null;prevTick=-1;showParts();syncView(true);
}
function syncView(jump=false){
  const t=Math.floor(position);
  if(prevTick===t&&!jump)return;
  prevTick=t;
  const bar=current.bars.find(b=>b.start+b.len>position)||current.bars[current.bars.length-1];
  const rect=barElements[bar.index],sec=current.sections[bar.section];
  if(prevBar!==bar||jump){
    // 高亮只检查正在演唱的这一行。
    const system=rect.closest('svg');
    if(!prevBar||barElements[prevBar.index].closest('svg')!==system){
      for(const el of toneElements)el.classList.remove('active');
      toneElements=system.querySelectorAll('.tone');
    }
    if(prevBar)barElements[prevBar.index]?.classList.remove('playing');
    rect.classList.add('playing');prevBar=bar;
    $('mass-section').value=bar.section;
    $('section-prev').disabled=bar.section===0;
    $('section-next').disabled=bar.section===current.sections.length-1;
    $('measure-count').textContent='第 '+(bar.index+1)+' / '+current.bars.length+' 小节';
    $('systems').querySelector('.current')?.classList.remove('current');
    rect.closest('.passage').classList.add('current');
    if(jump||($('follow').checked&&run)){
      const bounds=system.getBoundingClientRect(),box=paper.getBoundingClientRect();
      if(jump||bounds.top<box.top-3||bounds.bottom>box.bottom+3){
        let offset=bounds.top-box.top;
        if(bar===sec.first&&bounds.height<=box.height){
          const heading=system.previousElementSibling.getBoundingClientRect();
          offset-=Math.min(bounds.top-heading.top+2,box.height-bounds.height);
        }
        if(bounds.height>box.height){
          const active=system.querySelector('.lane:not(.muted)')?.getBoundingClientRect();
          if(active)offset+=Math.max(0,active.top-bounds.top-10);
        }
        if(bar.index===0&&jump)paper.scrollTop=0;else paper.scrollTop+=offset;
      }
    }
  }
  $('mass-seek').value=t;
  $('mass-seek').setAttribute('aria-valuetext',$('measure-count').textContent);
  for(const el of toneElements)el.classList.toggle('active',+el.dataset.tick<=t&&+el.dataset.end>t);
}
function go(t,resume=!!run){
  haltMusic();position=clamp(t,0,current.length);$('mass-error').hidden=true;
  syncView(true);if(resume)startMusic();
}
function togglePlay(){
  if(run||loading)haltMusic();
  else startMusic();
}
function refreshSound(){
  const playing=!!run||loading;
  haltMusic();remember();
  if(playing)startMusic();
}
function showParts(){
  $('systems').querySelectorAll('.lane').forEach(g=>g.classList.toggle('muted',!enabled.has(g.dataset.part)));
  for(const row of $('systems').querySelectorAll('.system')){
    row.classList.toggle('silent',!row.querySelector('.lane:not(.muted)'));
  }
  $('part-list').querySelectorAll('input').forEach(el=>el.checked=enabled.has(el.value));
  $('part-list').querySelectorAll('button').forEach(el=>pressed(el,enabled.size===1&&enabled.has(el.dataset.solo)));
  const all=enabled.size===current.parts.length;
  $('selected-parts').textContent=all?'全部声部 · 含器乐':'听 '+current.parts.filter(p=>enabled.has(p)).map(p=>parts[p]).join('、');
  $('selected-parts').title=$('selected-parts').textContent;
  $('mass-error').hidden=true;
}
function selectParts(list){
  if(!list.length)list=current.parts;
  enabled=new Set(list);showParts();refreshSound();
  if(!run&&!loading&&$('skip-silence').checked){
    const audible=b=>b.notes.some(n=>n.num&&enabled.has(n.part));
    const here=current.bars.find(b=>b.start+b.len>position);
    if(!here||!audible(here)){
      const b=current.bars.find(b=>b.start>=position&&audible(b))||current.bars.find(audible);
      if(b)go(b.start,false);
    }
  }
}
function openMass(s){
  current=s;position=0;loop=false;
  document.title=s.title+' · 天音圣咏团';
  $('mass-song').value=s.id;
  setOptions('mass-section',s.sections.map((a,i)=>new Option((i+1)+' · '+a.title,i)));
  $('mass-seek').max=s.length;
  $('song-detail').innerHTML=`<b>${s.title}</b><span>耿辉 曲</span><span>1 = ${s.key}　${s.time}</span><span>♩ = ${s.bpm}${s.style?'　'+s.style:''}</span>`;
  $('edition').textContent='《献礼弥撒套曲》第 '+s.pages+' 页。速度为练唱参考值。'+({
    credo:'第 140 页两处按团内标记合唱。男声和女声可分别勾选。',
    sanctus:'第 143 页第二次“欢呼之声”按团内标记唱“响彻云霄”。',
    agnus:'前奏一次，第 13 至 20 小节按团内唱法反复一次，已分列两遍。'
  }[s.id]||'')+(s.parts.includes('三')&&s.id!=='agnus'?'第三声部在结尾加入。':'');
  $('part-list').innerHTML=s.parts.map(p=>`<div class="mix-line"><label><input type="checkbox" value="${p}">${parts[p]}</label><button type="button" data-solo="${p}" aria-label="只听${parts[p]}">只听</button></div>`).join('');
  enabled=new Set(pref[s.id]?.filter(p=>s.parts.includes(p))||s.parts);
  if(!enabled.size)enabled=new Set(s.parts);
  pressed($('repeat-section'),false);
  renderMass();paper.scrollTop=0;
}
setOptions('mass-song',scores.map(s=>new Option(s.title,s.id)));
$('mass-song').onchange=e=>location.hash=e.target.value;
$('mass-play').onclick=togglePlay;
$('song-start').onclick=()=>go(0,false);
$('section-start').onclick=()=>go(sectionAt(position).start,false);
$('section-prev').onclick=()=>go(current.sections[+$('mass-section').value-1].start);
$('section-next').onclick=()=>go(current.sections[+$('mass-section').value+1].start);
$('mass-section').onchange=e=>go(current.sections[+e.target.value].start);
$('repeat-section').onclick=()=>{loop=!loop;pressed($('repeat-section'),loop);refreshSound()};
$('numeric').onclick=()=>{staff=false;renderMass();remember()};
$('western').onclick=()=>{staff=true;renderMass();remember()};
$('mix-open').onclick=$('selected-parts').onclick=()=>{$('mixer').showModal();$('mixer').scrollTop=0};
$('mixer').onclick=e=>{if(e.target===$('mixer')&&e.clientX<$('mixer').getBoundingClientRect().left)$('mixer').close()};
$('select-all').onclick=()=>selectParts(current.parts);
$('part-list').onchange=e=>{
  const list=[...$('part-list').querySelectorAll('input:checked')].map(el=>el.value);
  if(list.length)selectParts(list);else e.target.checked=true;
};
$('part-list').onclick=e=>{if(e.target.dataset.solo)selectParts([e.target.dataset.solo])};
$('mass-sound').onchange=e=>{prepareOrgan(e.target.value,true);refreshSound()};
$('pace').onchange=$('skip-silence').onchange=refreshSound;
$('mass-volume').oninput=e=>{if(master)master.gain.setTargetAtTime(+e.target.value/100,context.currentTime,.018);remember()};
$('follow').onchange=()=>{syncView(true);remember()};
let wasPlaying=false;
$('mass-seek').oninput=e=>{if(run){wasPlaying=true;haltMusic()}position=+e.target.value;syncView(true)};
$('mass-seek').onchange=()=>{if(wasPlaying)startMusic();wasPlaying=false};
$('systems').onclick=e=>{
  const el=e.target.closest('[data-tick]');
  if(el)go(+el.dataset.tick,true);
};
document.addEventListener('keydown',e=>{
  if(!current||$('mixer').open||e.target.closest('input,select,button,a'))return;
  const n=e.target.closest('[data-tick]');
  if(n&&e.key==='Enter'){e.preventDefault();go(+n.dataset.tick,true)}
  if(e.code==='Space'){e.preventDefault();togglePlay()}
});
function resizeScore(){
  if(current&&lastWidth!==$('systems').clientWidth)renderMass();
}
if(window.ResizeObserver)new ResizeObserver(resizeScore).observe($('systems'));
else window.addEventListener('resize',resizeScore);
window.addEventListener('pagehide',()=>{if(current)haltMusic()});

library.ready(id=>{
  const m=scores.find(s=>s.id===id),g=book.songs.find(s=>s.id===id);
  if(current)haltMusic();
  if(!$('gregorian').hidden)pause();
  for(const panel of [$('mixer'),$('settings-panel')])if(panel.open)panel.close();
  current=null;
  $('gregorian').hidden=!g;$('mass').hidden=!m;$('library').hidden=!!(g||m);
  if(m)openMass(m);
  else if(g){
    if(D.song.id!==id){
      $('song').value=id;$('song').dispatchEvent(new Event('change'));
    }else {songControls();render()}
  }
  if(m||g)prepareOrgan(m?$('mass-sound').value:S.timbre);
});
$('song').addEventListener('change',e=>history.replaceState(null,'','#'+e.target.value));

})();
