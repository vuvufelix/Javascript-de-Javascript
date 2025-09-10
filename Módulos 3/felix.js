const cursos = ["JAVASCRIPT", "HTML", "CSS", "ARDUINO", "RASPIBERY", "C++", "PYTHON", "JAVA", "C#"]

export default function getTodosCursos() {
    return cursos
}

function getCursos(i_curso) {
    return cursos[i_curso]
}

export {cursos, getCursos}