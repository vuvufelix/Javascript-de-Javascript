// O módulo concentra pedaços de códigos javascript dentro dele

// Quando agente utiliza o export default agente não precisa usar o método dentro das Aspas

import getTodosCursos  from "./curso";

// Para renomear eu uso o: as novoNome

//import { cursos as c, getCursos as gc } from "./curso";

// O * pega tudo que está a ser exportado do modulo ./curso
import * as m_cursos from "./curso"; 

console.log(getTodosCursos)
console.log(m_cursos.getCursos(1))
console.log(gc(2))