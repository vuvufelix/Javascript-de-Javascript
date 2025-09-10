import { cursos } from "./felix";
import { getCursos as meuCurso } from "./felix";
import getTodosCursos  from "./felix";

meuCurso(0)
getTodosCursos().forEach(cur => {
    console.log(cur)
})

