class Cursos {
    static cursos = ["JAVASCRIPT", "HTML", "CSS", "ARDUINO", "RASPIBERY", "C++", "PYTHON", "JAVA", "C#"]
    constructor(){}

    static getTodosCursos() {
        return this.cursos
    }

    static getCurso(i_curso) {
        return this.cursos[i_curso]
    }

    static addCurso(novoCurso) {
        this.cursos.push(novoCurso)
    }

    static apagarCursos() {
        this.cursos=[]
    }
}

export default Cursos