E prima data cand scriu un readme deci nu stiu cum sa incep :O

Detalii despre experienta:

Am lucrat la acest site cam in ultima suta de metrii (asa cum e si acest read me repesit) la backend iar in frontend doar in weekend-uri si din cauza atitudinii mele retrase mi-a fost rusine sa pun intrebari mentorului asa ca am lucrat cam cu ce am gasit online si in resurse.

Pentru un student de anul 1 care se adapteaza foarte greu la lipsa confortului si care este un perfectionist care inca nu s-a obisnuit cu ideea ca nu poate face nimic perfect si nu poate aloca timp pentru tot, mi s-a parut un task destul de sufocant pentru stilul meu de viata (sala+gatit+somn8-7ore+recuperat_pentru_partiale_ca_am_frecat_menta+si_alte_chestii_persoanale_etc)

Am inceput original sa scriu proiectul pe un laptop vechi care mergea extrem de greu. Dupa a doua saptamana am achizitionat unul nou (cadou de la ai mei cand eu incercam sa iau unul second hand, un i7 14700H cu un 5060, 16gb ram,1tb ssd, mai greu cu bateria dar rezista incat sa pot programa pe tren 4 ore de la bucuresti pana acasa).
La primul laptop am avut multe probleme cu instalarea pack-urilor necesare si versiunile aplicatiilor, compliatoarelor, etc. 
Odata cu transferul fisierelor de pe un laptop pe alttul, la fel, unele s-au stricat si au trebui rescrise si de acolo am inceput sa fiu paranoic ca ratez lucruri si nu le scriu bine/raman fara timp.

Din cauza lipsei mele de implicare si programului ciudat in care lucram m-am retinut din a pune intrebari mentorei mele, fiindca imi era "rusine" ig. Am inteles ca a fost o alegere gresita. Daca as fi facut-o, i-as fi pus FOARTE multe intrebari intr-o singura zi random...

Am primit reprosuri de la multi cum ca site-ul asta e facut cu AI in totalitate :(
Da, am folosit AI-ul (goofy a gemini) in partea de back-end multisor dar nu in partea de front end.
Singura scuza e ca in capul meu erau multe de inteles si facut deodata si frica de a omite ceva + erorile pe care le intampinau m-au impins sa consider folosirea AI-ului ceva corect. 

Back End: Aveam 3/10 experienta de facut backend-uriainainte de proba. A fost o parte cat de cat neplacuta din acest motiv si m-am folosit de multe. Intr-un final am pus o tona de intrebari lui gemini si m-am folosit de el ca sa scriu o parte din server.js, cam 40% in inceput. 

Front End: A fost lejer, mai facusem front end-uri si in trecut si nu a fost mare lucru doar mult de scris.

Functionalitatile site-ului:

Interfata: foarte simplu facuta, m-am inspirat mult din sursa de pe figma dar nu am facut-o 1-1. Recunosc ca nu m-am concentrat prea tare pe design fiindca logo-ul l-am pus intr-un background remover dupa un ss pe figma si a cam pierdut careva din elementele sale principale (gen legetura intre cele doua litere si cercul din spate). Iar, am folosit un site de transfer in svg pentru fiecare element. Nu am adaugat elementele de fundal cum era broasca, telefonul care filma, etc deoarece imi dadea overlap cu restul elementelor, ba chiar nu se mai puteau accesa butoanele din header si nu am mai avut timp sa remediez problema...

Homepage: Prezinta Logo-ul site-ului incadrat intr-un buton care poate fi actionat pentru a intra pe paginile vlogurilor, in stanga sus are acelasi tip de buton dar acela face parte din header.
Mai jos se intalneste un scris care intampina utilizatorii. Acesta nu se schimba decat daca intrii intr-un cont cu butonul de login sau iti creezi/registrezi un cont. 
Sub scrisul respectiv exista doua butoane care am vazut ca apareau in deisgn-ul figma: "Vezi vlogurile" care te duce pe pagina de vloguri si "Creeaza cont" care te duce la pagina de resgister.
Este prezent si footerul jos.

Footer + header: Headerul are consant un buton care reprezinta ce se afiseaza principal pe pagina de home si chiar de redirectioneaza la pagina de home. In dreapta in cazul in care pagina este prea subtire/pe mobile apare un simbol cu 3 linii de unde se acceseaza butoanele de profil, search si register/login/logout depinzand daca utulizatorul s-a logat in cont.
Ambele sunt prezente pe orice pagina. Footerul are 4 butoane care redirectioneaza pe facebook,instagram,youtube si twitch (am incrucat simbolurile pt switch si youtube si acum sunt doua de youtube but it works ig).
(a fost interesanta partea cu stateful si mi-a luat ceva sa o inteleg dar a fost okei)

La search si filtre pentru cautarea videourilor m-am chinuit si nu am putut programa singur fara sa dea erori asa ca acolo am folosit eventual AI-ul. Pe scurt, codul preia cu GET un tag "vlog.distinct" si intr-un query imparte tag-ul in litere astfel incat sa il gaseasca exact in baza de date. Depinzand de cate tag uri introduc, apar vlog urile care au macaar unul dintre ele.

Register+Login:ii efectiv formularul inceput la workshop1, nothing to add, very easy pe partea de front end. Totusi in partea de backend a fost ceva nou. Conectarea la baza de date am creat-o ca un end point si acestea raman salvate in baza de date de la compass. Am adugat functii de resetare a parolei (care nu trimit nimic real pe email), site-ul observa daca nu ai pus parola corecta, si exsista posibilitatea de a da sign in with google dar in real doar este creat un cont figurativ care pune emailul automat in baza de date. Parola se salveaza normal ca restul datelor DAR este secretizata cu o functie bcrypt.hash (gasita pe reddit) care o face sa apara foarte fain si profi in compass.

Login este asemanator care adauga mesaje de eroare in cazul in care datele nu sunt corecte. Datele sunt salvate local in compass, nu in cookies. In cazul in care se introduc datele corect utilizatorul este dus pe pagina contului sau.
Cererile de POST sunt trecute in localStorage, actualizeaza cu un token Navbar-ul (de la login se schimba butonul in logout, si register in profile)
In backend, email-ul este salvat si se aplica o functie de lowercase si se cauta in baza de date pentru a afisa mesa de eroare in caz ca nu se gaseste parola sau emailul.


Authorization-ul a fost ceva destul de complicat pentru mine si mi-a luat ceva sa inteleg cum functioneaza si ce ar trebui sa fac.
Pe scurt, serverul genereaza un json token care include id-ul utilizatorului, rolul de user/admin (nu exista admin tho, nu am facut asa ceva, dar rolul e acolo) si username-ul. Astea se salveaza local si trimit cererile la header-ul Authorization, in backend, server.js.
In lipsa header-ului se considera ca persoana nu este logata si se afiseaza acest mesaj cand se da like la o postare (cu functia handlelike)
1 problema si un bug: nu am asigurat si niste "3 punte" in cadrul unui vlog care iti permite unui utilizator sa dai share sau ceva, nici macar sa incerci sa dai delete. Bug-ul e ca atunci cand intri pe un videoclip apar +2 views in loc de 1.
Modul in care am scris functiile este unul standard gasit in niste tutorial destul de comprinzatoare de pe reddit.(sursa la final)

Profil: am facut un card cu detaliile contului (nume, email, telefon) care ia datele din state-ul salvat la login in localStorage, plus posibilitatea de a se edita username-ul si telefonul. Sub card sunt puse vlogurile postate de utilizator intr-un ca intr-o galierie(cum e pe vlogs) (filtrate dupa authorId, iar daca ai rol de admin iti apar toate ca sa le poti gestiona, chiar daca nu exista o modalitate sa devi admin din site). Utilizatorii edita postarile sau sa le stearga. Functia loadmyvlogs preia cu un fetch get din compass unde sunt salvate vlogurile dupa user.
Exista si butonul post a vlog atasat functiei setshowcreatemodal care deschide un modal cu un formular pentru detaliile vlogului (m am gandit sa numesc asta postavlogaction dar cica se numeste modal sooo). Handlecreatevlog vine cu un post si se posteaza mai intai in compass, dupa apre pe site.

Leaderboard: m am decis ca e mai usor daca il fac dupa un "most liked". Are animatie care verifica daca un user a dat like sau nu la un vlog (RAMANE SI DUPA REFRESH). Cand apesi sa dai like verifica putin daca ai token si te avertizeaza ca trebuie sa fi logat.
Am creat o functie si de onUpdateVlog care da patch si apeleaza functia ,la sugestia copilotului din studio code cand corectam o eroare. Acum ca scriu, s-ar putea ca de acolo sa apara eroarea in care cresc view urile de doua ori..

Filtrele la search: recunosc ca am avut nevoie de gemini aici fiindca nu stiam cum sa includ filtre pe search bar automat si sa le scot. Mi-a scris niste functii care trimite filtrele prin get si imparte tag urile dupa virgula si le cauta in compass urmand tag urile atasate vlogurilor si scoate vlogurile care se potrivesc cel mai mult.

Cum se ruleaza aplicatia?
Dupa npm install si instalarea mongodb compass si deschiderea aplicatiei, conectarea la local host 27017 local, se deschid doua terminale de git bash, intr-unul se introduc comenzile: "cd siteLigaBackEnd" si "node server.js", iar in celalalt:"cd siteLigaFrontEnd" si "npm run dev" iar site-ul va porni pe http://localhost:5173/



Multumesc mult pentru citire, sper ca am fost destul de explicit si ca am trecut cat de cat proba. Sunt exited sa incerc sa invat lucruri noi de la altii. Singur, recunosc dupp aceasta experienta, ajung sa iau exemplele altora.







SURSE:
https://www.reddit.com/r/webdev/
https://react.dev/learn/
https://developer.mozilla.org/en-US/docs/Web/API/
https://picsvg.com/
https://www.photoroom.com/tools/background-remover
https://community.fly.io/
https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Tools_and_setup/set_up_a_local_testing_server
https://stackoverflow.com/questions/6084360/using-node-js-as-a-simple-web-server






