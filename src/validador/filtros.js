const fnvalidador = [
  {
    nombre: "longitud mímima",
    fn: (pwd) => pwd.length >= 8,
  },
  {
    nombre: "Espacios",
    fn: (pwd) => !pwd.includes(" "),
  },
  ,
  {
    nombre: "longitud máxima",
    fn: (pwd) => pwd.length <= 12,
  },
  {
    nombre: "Espacios",
    fn: (pwd) => !pwd.includes(" "),
  },
  {
    nombre: "Caracteres Especiales",
    fn: (pwd) => ["!", "#", "$", "%", "&", "="].some((c) => pwd.includes(c)),
  },
  {
    nombre: "Caracteres Especiales",
    fn: (pwd) => [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].some((c) => pwd.includes(c)),
  },
  {
    nombre: "El último caracter no puede ser caractere especial",
    fn: (password) => {
      const caracteresEspeciales = ["!", "#", "$", "%", "&", "="];
      const ultimoCaracter = password[password.length - 1];
      return !caracteresEspeciales.includes(ultimoCaracter);
    },
  },
];

module.exports = fnvalidador;
