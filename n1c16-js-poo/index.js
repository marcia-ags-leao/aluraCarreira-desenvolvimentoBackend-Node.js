import User from "./User.js";
import Admin from "./Admin.js";
import Docente from "./Docente.js";

const novoUser = new User('Márcia', 'mag@gmail.com', '1990-07-22');
const novoAdmin = new Admin('João', 'joao@gmail.com', '1990-07-22');
console.log(novoUser.exibirInfos());
console.log(novoAdmin.exibirInfos());