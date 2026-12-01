/* Reels generados a partir del desarrollo teórico de cada tema. */
window.REELS = [
{
"id": "t1-1",
"tema": "T1",
"title": "Del problema al programa en 30 s",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Del problema al programa en 30 s",
"sub": "Objetivo: organizar el desarrollo de un programa, manejar con soltura los tipos, la memoria y las funciones de C++, y…",
"d": 6,
"cap": "Objetivo: organizar el desarrollo de un programa, manejar con soltura los tipos, la memoria y las funciones de C++, y escribir algoritmos correctos…"
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Antes de escribir una línea de código hay dos pasos : entender el problema y diseñar la…",
"Una cosa es saber resolver un problema y otra que esa forma de resolverlo sea expresable en un…",
"C++ es un lenguaje compilado y de tipado estático : el compilador comprueba los tipos antes de…",
"La memoria de un programa tiene dos zonas que hay que distinguir siempre: la pila ( stack )…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: organizar el desarrollo de un programa, manejar con soltura los tipos, la…",
"Antes de escribir una línea de código hay dos pasos : entender el problema y diseñar la…",
"Una cosa es saber resolver un problema y otra que esa forma de resolverlo sea…"
],
"d": 7
}
]
},
{
"id": "t1-2",
"tema": "T1",
"title": "Qué hace C++ por ti y qué no",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Qué hace C++ por ti y qué no",
"sub": "C++ es un lenguaje compilado : escribes .cpp , el compilador lo traduce a un programa que la máquina ejecuta…",
"d": 6,
"cap": "C++ es un lenguaje compilado : escribes .cpp , el compilador lo traduce a un programa que la máquina ejecuta directamente, y por eso es rápido y se…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"C++ es un lenguaje compilado : escribes .cpp , el compilador lo traduce a un programa que la…",
"La contrapartida: tú controlas la memoria.",
"Cada variable local vive en la pila (stack) y desaparece sola al acabar su bloque; lo que…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"C++ es un lenguaje compilado : escribes .cpp , el compilador lo traduce a un programa…",
"La contrapartida: tú controlas la memoria.",
"Cada variable local vive en la pila (stack) y desaparece sola al acabar su bloque; lo…"
],
"d": 7
}
]
},
{
"id": "t1-3",
"tema": "T1",
"title": "Paso de parámetros: valor, referencia y const",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Paso de parámetros: valor, referencia y const",
"sub": "Cuando llamas a una función, ¿qué recibe?",
"d": 6,
"cap": "Cuando llamas a una función, ¿qué recibe?"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Cuando llamas a una función, ¿qué recibe?",
"Por valor ( void f(int x) ) recibe una copia : lo que haga con ella no afecta al original.",
"Por referencia ( void f(int &x) ) recibe un alias del original: lo modifica."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Cuando llamas a una función, ¿qué recibe?",
"Por valor ( void f(int x) ) recibe una copia : lo que haga con ella no afecta al…",
"Por referencia ( void f(int &x) ) recibe un alias del original: lo modifica."
],
"d": 7
}
]
},
{
"id": "t1-4",
"tema": "T1",
"title": "Un sistema en tiempo real",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Un sistema en tiempo real",
"sub": "Un sistema de tiempo real es aquel en el que el resultado correcto depende del valor lógico y también del instante en…",
"d": 6,
"cap": "Llegar tarde equivale a fallar."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Tiempo real estricto (hard): un plazo perdido es un fallo grave (frenos, airbag).",
"Tiempo real firme (firm): el resultado tardío no sirve, pero el sistema sigue.",
"Tiempo real blando (soft): el retraso degrada la calidad, sin fallo crítico (vídeo)."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Del problema al programa",
"body": "Define el problema y sus entradas, salidas y plazos.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"Un sistema de tiempo real es aquel en el que el resultado correcto depende del valor…",
"Tiempo real estricto (hard): un plazo perdido es un fallo grave (frenos, airbag).",
"Tiempo real firme (firm): el resultado tardío no sirve, pero el sistema sigue."
],
"d": 7
}
]
},
{
"id": "t1-6",
"tema": "T1",
"title": "Método paso a paso · Del problema al programa",
"link": "tema-01.html",
"scenes": [
{
"t": "title",
"kick": "T1",
"text": "Método paso a paso · Del problema al programa",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Entiende el problema y escribe a mano un par de casos de ejemplo con su resultado esperado.…",
"Diseña la solución en pasos, antes de teclear: qué datos hacen falta, en qué estructura se…",
"Escribe funciones pequeñas , una por tarea, con nombres que digan lo que hacen.",
"Decide el paso de parámetros: ¿sólo lo lees? const T& . ¿Lo modificas? T& . ¿Es un tipo…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Pasar un vector o un string grande por valor sin querer: se copia entero en cada llamada. Devolver una referencia o un puntero a una variable local . Al salir de la función esa memoria ya no es válida. Olvidar…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Entiende el problema y escribe a mano un par de casos de ejemplo con su resultado…",
"Diseña la solución en pasos, antes de teclear: qué datos hacen falta, en qué estructura…",
"Escribe funciones pequeñas , una por tarea, con nombres que digan lo que hacen."
],
"d": 7
}
]
},
{
"id": "t2-1",
"tema": "T2",
"title": "La biblioteca estándar: string, vector y map en…",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "La biblioteca estándar: string, vector y map en 30 s",
"sub": "Objetivo: usar los contenedores y las funciones de la STL que entran en el examen, con la hoja de referencia de clases…",
"d": 6,
"cap": "Objetivo: usar los contenedores y las funciones de la STL que entran en el examen, con la hoja de referencia de clases delante."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"La STL es lo que hace productivo a C++: contenedores, iteradores y algoritmos ya escritos y…",
"string es un vector de caracteres con operaciones de texto: size , substr , find , insert …",
"vector es un array que crece. Acceso por índice en tiempo constante, inserción al final…",
"map guarda pares clave-valor ordenados por clave , con búsqueda, inserción y borrado en O(log…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: usar los contenedores y las funciones de la STL que entran en el examen, con…",
"La STL es lo que hace productivo a C++: contenedores, iteradores y algoritmos ya…",
"string es un vector de caracteres con operaciones de texto: size , substr , find …"
],
"d": 7
}
]
},
{
"id": "t2-2",
"tema": "T2",
"title": "Los contenedores: quién guarda qué",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Los contenedores: quién guarda qué",
"sub": "La biblioteca estándar (STL) te da estructuras ya hechas. string : texto con operaciones ( size , substr , find …",
"d": 6,
"cap": "La biblioteca estándar (STL) te da estructuras ya hechas. string : texto con operaciones ( size , substr , find , insert , erase ). vector : una…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"La biblioteca estándar (STL) te da estructuras ya hechas. string : texto con operaciones (…",
"Conviene saber la diferencia entre v[i] (rápido, pero no comprueba límites : fuera de rango es…",
"Las posiciones empiezan en 0 ; find devuelve string::npos si no encuentra nada."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"La biblioteca estándar (STL) te da estructuras ya hechas. string : texto con…",
"Conviene saber la diferencia entre v[i] (rápido, pero no comprueba límites : fuera de…",
"Las posiciones empiezan en 0 ; find devuelve string::npos si no encuentra nada."
],
"d": 7
}
]
},
{
"id": "t2-3",
"tema": "T2",
"title": "Recorrer, ordenar y contar",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Recorrer, ordenar y contar",
"sub": "Para recorrer un contenedor, el bucle de rango: for (const auto &x : v) .",
"d": 6,
"cap": "Para recorrer un contenedor, el bucle de rango: for (const auto &x : v) ."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Para recorrer un contenedor, el bucle de rango: for (const auto &x : v) .",
"Para ordenar: sort(v.begin(), v.end()) .",
"Para contar elementos de una frase se usa un map<string,int> : m[palabra]++ crea la entrada…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Para recorrer un contenedor, el bucle de rango: for (const auto &x : v) .",
"Para ordenar: sort(v.begin(), v.end()) .",
"Para contar elementos de una frase se usa un map<string,int> : m[palabra]++ crea la…"
],
"d": 7
}
]
},
{
"id": "t2-4",
"tema": "T2",
"title": "La biblioteca estándar",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "La biblioteca estándar",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"std::string : cadenas que gestionan su memoria. Se concatenan con + y se comparan con == .",
"std::vector : vector dinámico con push_back , size() y acceso por índice.",
"std::map : diccionario ordenado clave-valor, con búsqueda logarítmica."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Iteradores",
"body": "Un iterador generaliza el puntero.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "text",
"head": "Cuidado",
"body": "Acceder a v[i] fuera de rango no lanza excepción: es comportamiento indefinido. v.at(i) sí comprueba el rango.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"std::string : cadenas que gestionan su memoria. Se concatenan con + y se comparan con…",
"std::vector : vector dinámico con push_back , size() y acceso por índice.",
"std::map : diccionario ordenado clave-valor, con búsqueda logarítmica."
],
"d": 7
}
]
},
{
"id": "t2-6",
"tema": "T2",
"title": "Método paso a paso · La biblioteca estándar…",
"link": "tema-02.html",
"scenes": [
{
"t": "title",
"kick": "T2",
"text": "Método paso a paso · La biblioteca estándar: string…",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Elige el contenedor por la operación que más repitas: recorrer o indexar → vector ; buscar por…",
"Para leer un fichero: abre, comprueba que se abrió, lee con getline en un while , procesa cada…",
"Para trocear una línea usa stringstream con >> , o find + substr en bucle si el separador no…",
"Para contar con un map: m[clave]++ . No hace falta comprobar si existe: operator[] la crea con…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Comparar el resultado de s.find(...) con -1 o con 0 . Hay que compararlo con string::npos , y ojo: una ocurrencia en la posición 0 es un resultado válido , así que if (s.find(x)) está mal. Usar m[clave] para…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Elige el contenedor por la operación que más repitas: recorrer o indexar → vector …",
"Para leer un fichero: abre, comprueba que se abrió, lee con getline en un while …",
"Para trocear una línea usa stringstream con >> , o find + substr en bucle si el…"
],
"d": 7
}
]
},
{
"id": "t3-1",
"tema": "T3",
"title": "Programación basada en objetos en 30 s",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Programación basada en objetos en 30 s",
"sub": "Objetivo: escribir clases bien formadas: atributos privados, constructores, métodos const, sobrecarga de operadores y…",
"d": 6,
"cap": "Objetivo: escribir clases bien formadas: atributos privados, constructores, métodos const, sobrecarga de operadores y gestión de recursos."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"La programación basada en objetos (PBO) es usar clases para agrupar datos y las operaciones…",
"Una clase define un tipo nuevo: sus atributos (el estado) y sus métodos (el comportamiento).…",
"El constructor se llama al crear el objeto y su trabajo es dejarlo en un estado válido. Puede…",
"La lista de inicialización ( : x_(x), y_(y) ) inicializa los atributos antes de entrar en el…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: escribir clases bien formadas: atributos privados, constructores, métodos…",
"La programación basada en objetos (PBO) es usar clases para agrupar datos y las…",
"Una clase define un tipo nuevo: sus atributos (el estado) y sus métodos (el…"
],
"d": 7
}
]
},
{
"id": "t3-2",
"tema": "T3",
"title": "Clase, objeto y constructor",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Clase, objeto y constructor",
"sub": "Una clase es un molde: agrupa atributos (datos) y métodos (funciones que trabajan con ellos).",
"d": 6,
"cap": "Una clase es un molde: agrupa atributos (datos) y métodos (funciones que trabajan con ellos)."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Una clase es un molde: agrupa atributos (datos) y métodos (funciones que trabajan con ellos).",
"Un objeto es una pieza fabricada con ese molde.",
"Los atributos se declaran private (nadie de fuera los toca) y se ofrece acceso con métodos…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Una clase es un molde: agrupa atributos (datos) y métodos (funciones que trabajan con…",
"Un objeto es una pieza fabricada con ese molde.",
"Los atributos se declaran private (nadie de fuera los toca) y se ofrece acceso con…"
],
"d": 7
}
]
},
{
"id": "t3-3",
"tema": "T3",
"title": "Sobrecarga de operadores y orden de vida",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Sobrecarga de operadores y orden de vida",
"sub": "Puedes enseñar a tu clase a usar los operadores normales: operator+ para sumar dos puntos, operator== para compararlos…",
"d": 6,
"cap": "Puedes enseñar a tu clase a usar los operadores normales: operator+ para sumar dos puntos, operator== para compararlos, operator<< (como función…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Puedes enseñar a tu clase a usar los operadores normales: operator+ para sumar dos puntos…",
"Regla útil para trazar un programa: los objetos se construyen en el orden en que se declaran y…",
"Al copiar ( Punto c(b); o pasar por valor) se llama al constructor de copia; si la clase tiene…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Puedes enseñar a tu clase a usar los operadores normales: operator+ para sumar dos…",
"Regla útil para trazar un programa: los objetos se construyen en el orden en que se…",
"Al copiar ( Punto c(b); o pasar por valor) se llama al constructor de copia; si la…"
],
"d": 7
}
]
},
{
"id": "t3-4",
"tema": "T3",
"title": "Clases y encapsulación",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Clases y encapsulación",
"sub": "Una clase agrupa datos y funciones que trabajan sobre ellos.",
"d": 6,
"cap": "Con private se oculta el estado interno y solo se accede por métodos públicos."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Constructor : inicializa el objeto. Destructor : libera recursos.",
"Métodos const : no modifican el objeto. Conviene marcarlos siempre que sea posible."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Gestión de recursos (RAII)",
"body": "Un objeto adquiere un recurso en su constructor y lo libera en su destructor.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"Una clase agrupa datos y funciones que trabajan sobre ellos.",
"Constructor : inicializa el objeto. Destructor : libera recursos.",
"Métodos const : no modifican el objeto. Conviene marcarlos siempre que sea posible."
],
"d": 7
}
]
},
{
"id": "t3-6",
"tema": "T3",
"title": "Método paso a paso · Programación basada en…",
"link": "tema-03.html",
"scenes": [
{
"t": "title",
"kick": "T3",
"text": "Método paso a paso · Programación basada en objetos",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Identifica el estado que la clase debe guardar y hazlo private .",
"Escribe los constructores que necesite el enunciado, siempre con lista de inicialización.",
"Marca const todos los métodos que no modifiquen el objeto, empezando por los getters .",
"Si la clase reserva memoria , escribe destructor, constructor de copia y operator= ; si no…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Poner los atributos public «para no escribir getters ». Rompe el encapsulamiento y es lo primero que se penaliza. Asignar en el cuerpo del constructor en lugar de usar la lista de inicialización: con atributos…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Identifica el estado que la clase debe guardar y hazlo private .",
"Escribe los constructores que necesite el enunciado, siempre con lista de…",
"Marca const todos los métodos que no modifiquen el objeto, empezando por los getters ."
],
"d": 7
}
]
},
{
"id": "t4-1",
"tema": "T4",
"title": "Programación orientada a objetos: herencia y…",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Programación orientada a objetos: herencia y polimorfismo…",
"sub": "Objetivo: usar herencia, métodos virtuales y clases abstractas, y entender qué decide el compilador y qué se decide en…",
"d": 6,
"cap": "Objetivo: usar herencia, métodos virtuales y clases abstractas, y entender qué decide el compilador y qué se decide en ejecución."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"La herencia expresa una relación « es un »: un Coche es un Vehiculo . La clase derivada hereda…",
"Si la relación es « tiene un » (un coche tiene un motor), lo correcto no es heredar sino…",
"El acceso protected aparece aquí: es como private pero visible para las clases derivadas. La…",
"Al construir un objeto derivado se llama primero al constructor de la base y luego al de la…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: usar herencia, métodos virtuales y clases abstractas, y entender qué decide…",
"La herencia expresa una relación « es un »: un Coche es un Vehiculo . La clase derivada…",
"Si la relación es « tiene un » (un coche tiene un motor), lo correcto no es heredar…"
],
"d": 7
}
]
},
{
"id": "t4-2",
"tema": "T4",
"title": "Herencia y métodos virtuales",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Herencia y métodos virtuales",
"sub": "Una clase derivada hereda atributos y métodos de la base y añade o cambia los suyos ( class Circulo : public Figura ).",
"d": 6,
"cap": "Una clase derivada hereda atributos y métodos de la base y añade o cambia los suyos ( class Circulo : public Figura )."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Una clase derivada hereda atributos y métodos de la base y añade o cambia los suyos ( class…",
"El polimorfismo permite tratar objetos distintos por su interfaz común: un vector<Figura*>…",
"Esto solo funciona si el método es virtual en la base."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Una clase derivada hereda atributos y métodos de la base y añade o cambia los suyos (…",
"El polimorfismo permite tratar objetos distintos por su interfaz común: un…",
"Esto solo funciona si el método es virtual en la base."
],
"d": 7
}
]
},
{
"id": "t4-3",
"tema": "T4",
"title": "El destructor virtual",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "El destructor virtual",
"sub": "Si borras un objeto derivado a través de un puntero a la base ( Figura *f = new Circulo(2); delete f; ), C++ decide qué…",
"d": 6,
"cap": "Si borras un objeto derivado a través de un puntero a la base ( Figura *f = new Circulo(2); delete f; ), C++ decide qué destructor llamar según el…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Si borras un objeto derivado a través de un puntero a la base ( Figura *f = new Circulo(2)…",
"Sin virtual se ejecuta solo ~Figura() y el ~Circulo() no, así que lo propio del círculo (por…",
"Regla: toda clase pensada para ser base de otras lleva destructor virtual ."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Si borras un objeto derivado a través de un puntero a la base ( Figura *f = new…",
"Sin virtual se ejecuta solo ~Figura() y el ~Circulo() no, así que lo propio del círculo…",
"Regla: toda clase pensada para ser base de otras lleva destructor virtual ."
],
"d": 7
}
]
},
{
"id": "t4-4",
"tema": "T4",
"title": "Herencia",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Herencia",
"sub": "La herencia permite crear una clase a partir de otra, reutilizando su código.",
"d": 6,
"cap": "La clase derivada es un caso particular de la base."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Herencia pública : la derivada es un subtipo de la base.",
"Los métodos virtual permiten redefinir comportamiento en la derivada."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Polimorfismo",
"body": "Con un puntero o referencia a la base, la llamada a un método virtual ejecuta la versión del objeto real.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"La herencia permite crear una clase a partir de otra, reutilizando su código.",
"Herencia pública : la derivada es un subtipo de la base.",
"Los métodos virtual permiten redefinir comportamiento en la derivada."
],
"d": 7
}
]
},
{
"id": "t4-5",
"tema": "T4",
"title": "Coste del polimorfismo",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Coste del polimorfismo",
"sub": "Una llamada virtual se resuelve en tiempo de ejecución con una tabla de funciones.",
"d": 6,
"cap": "Una llamada virtual se resuelve en tiempo de ejecución con una tabla de funciones."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Una llamada virtual se resuelve en tiempo de ejecución con una tabla de funciones.",
"Tiene un pequeño coste, que en sistemas de tiempo real puede importar y ha de tenerse en…"
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Una llamada virtual se resuelve en tiempo de ejecución con una tabla de funciones.",
"Tiene un pequeño coste, que en sistemas de tiempo real puede importar y ha de tenerse…"
],
"d": 7
}
]
},
{
"id": "t4-7",
"tema": "T4",
"title": "Método paso a paso · Programación orientada a…",
"link": "tema-04.html",
"scenes": [
{
"t": "title",
"kick": "T4",
"text": "Método paso a paso · Programación orientada a objetos…",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Decide si hay herencia: pregúntate si es «es un» o «tiene un». Si es «tiene un», compón.",
"Pon en la base lo común y declara virtual todo lo que cada derivada vaya a hacer de forma…",
"Destructor virtual en la base, siempre que vaya a usarse polimórficamente.",
"En cada derivada , llama al constructor de la base en la lista de inicialización y marca los…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Olvidar virtual en el método de la base. El código compila y se ejecuta, pero siempre llama a la versión de la base: es el fallo más difícil de ver. Olvidar el destructor virtual . No da ningún error visible…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Decide si hay herencia: pregúntate si es «es un» o «tiene un». Si es «tiene un», compón.",
"Pon en la base lo común y declara virtual todo lo que cada derivada vaya a hacer de…",
"Destructor virtual en la base, siempre que vaya a usarse polimórficamente."
],
"d": 7
}
]
},
{
"id": "t5-1",
"tema": "T5",
"title": "Concurrencia: hilos en C++11 en 30 s",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Concurrencia: hilos en C++11 en 30 s",
"sub": "Objetivo: lanzar hilos, pasarles parámetros y recoger resultados, y entender por qué la ejecución intercalada rompe el…",
"d": 6,
"cap": "Objetivo: lanzar hilos, pasarles parámetros y recoger resultados, y entender por qué la ejecución intercalada rompe el código secuencial."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Un programa concurrente es un programa con varios «main» a la vez. Cada hilo ejecuta una…",
"La distinción que hay que tener clara: proceso = hilos + recursos . Un proceso tiene su propio…",
"Un hilo se crea construyendo un objeto std::thread con la función que debe ejecutar y sus…",
"Antes de destruir un thread hay que decidir qué hacer con él: join() espera a que termine…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: lanzar hilos, pasarles parámetros y recoger resultados, y entender por qué la…",
"Un programa concurrente es un programa con varios «main» a la vez. Cada hilo ejecuta…",
"La distinción que hay que tener clara: proceso = hilos + recursos . Un proceso tiene su…"
],
"d": 7
}
]
},
{
"id": "t5-2",
"tema": "T5",
"title": "Qué es un hilo y para qué sirve",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Qué es un hilo y para qué sirve",
"sub": "Un hilo es una línea de ejecución dentro de un programa.",
"d": 6,
"cap": "Un hilo es una línea de ejecución dentro de un programa."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Un hilo es una línea de ejecución dentro de un programa.",
"Con varios hilos, el programa puede hacer cosas a la vez (en varios núcleos) o repartir el…",
"Se lanza con thread h(funcion, args…) y se espera su final con h.join() (si no se hace join …"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Un hilo es una línea de ejecución dentro de un programa.",
"Con varios hilos, el programa puede hacer cosas a la vez (en varios núcleos) o repartir…",
"Se lanza con thread h(funcion, args…) y se espera su final con h.join() (si no se hace…"
],
"d": 7
}
]
},
{
"id": "t5-3",
"tema": "T5",
"title": "Condiciones de carrera y ley de Amdahl",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Condiciones de carrera y ley de Amdahl",
"sub": "Cuando dos hilos modifican la misma variable sin protección hay una condición de carrera : ++n no es una operación…",
"d": 6,
"cap": "Cuando dos hilos modifican la misma variable sin protección hay una condición de carrera : ++n no es una operación única, sino leer, sumar y…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Cuando dos hilos modifican la misma variable sin protección hay una condición de carrera : ++n…",
"El resultado es impredecible y cambia de una ejecución a otra.",
"Se arregla con exclusión mutua ( mutex ) o con tipos atomic ."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Cuando dos hilos modifican la misma variable sin protección hay una condición de…",
"El resultado es impredecible y cambia de una ejecución a otra.",
"Se arregla con exclusión mutua ( mutex ) o con tipos atomic ."
],
"d": 7
}
]
},
{
"id": "t5-4",
"tema": "T5",
"title": "Hilos en C++11",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Hilos en C++11",
"sub": "Un hilo es un flujo de ejecución que comparte la memoria con el proceso.",
"d": 6,
"cap": "C++11 incluye std::thread para crearlos y esperar a su final con join() ."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"std::thread t(f); crea un hilo que ejecuta f .",
"t.join() espera a que termine. t.detach() lo deja libre."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Condiciones de carrera",
"body": "Dos hilos que acceden a la misma variable y al menos uno la escribe, sin sincronizar, producen una condición de carrera.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "text",
"head": "Cuidado",
"body": "Si el objeto std::thread se destruye sin join ni detach, el programa termina. Hay que cerrar siempre el hilo.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Un hilo es un flujo de ejecución que comparte la memoria con el proceso.",
"std::thread t(f); crea un hilo que ejecuta f .",
"t.join() espera a que termine. t.detach() lo deja libre."
],
"d": 7
}
]
},
{
"id": "t5-5",
"tema": "T5",
"title": "Atomicidad",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Atomicidad",
"sub": "std::atomic garantiza que una operación de lectura o escritura sobre una variable se hace de forma indivisible.",
"d": 6,
"cap": "std::atomic garantiza que una operación de lectura o escritura sobre una variable se hace de forma indivisible."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"std::atomic garantiza que una operación de lectura o escritura sobre una variable se hace de…",
"Es más ligero que un mutex para una sola variable."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"std::atomic garantiza que una operación de lectura o escritura sobre una variable se…",
"Es más ligero que un mutex para una sola variable."
],
"d": 7
}
]
},
{
"id": "t5-7",
"tema": "T5",
"title": "Método paso a paso · Concurrencia: hilos en…",
"link": "tema-05.html",
"scenes": [
{
"t": "title",
"kick": "T5",
"text": "Método paso a paso · Concurrencia: hilos en C++11",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Identifica el trabajo que puede hacerse en paralelo y escríbelo como una función que no…",
"Escribe la función del hilo con los parámetros que necesita y los resultados por referencia.",
"Lanza los hilos , normalmente en un vector<thread> con emplace_back .",
"Haz join() de todos antes de leer los resultados. Hasta ese momento, los resultados no son…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Olvidar join() o detach() : el programa aborta al destruir el objeto thread . Pasar una referencia sin ref() : el hilo recibe una copia y el resultado nunca llega al original. Si la función espera int& , ni…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Identifica el trabajo que puede hacerse en paralelo y escríbelo como una función que no…",
"Escribe la función del hilo con los parámetros que necesita y los resultados por…",
"Lanza los hilos , normalmente en un vector<thread> con emplace_back ."
],
"d": 7
}
]
},
{
"id": "t6-1",
"tema": "T6",
"title": "Sincronización: mutex, variables de condición y…",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Sincronización: mutex, variables de condición y monitores…",
"sub": "Objetivo: proteger los datos compartidos, hacer que un hilo espere a otro y diseñar clases seguras entre hilos…",
"d": 6,
"cap": "Objetivo: proteger los datos compartidos, hacer que un hilo espere a otro y diseñar clases seguras entre hilos (monitores)."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"La exclusión mutua es la solución a la condición de carrera: garantizar que, mientras un hilo…",
"En C++ moderno no se llama a lock y unlock a mano : se usa lock_guard , que bloquea en su…",
"unique_lock es un lock_guard más flexible: se puede desbloquear y volver a bloquear, y es el…",
"Un mutex resuelve «no entréis a la vez», pero no «espera a que haya datos». Para eso está la…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: proteger los datos compartidos, hacer que un hilo espere a otro y diseñar…",
"La exclusión mutua es la solución a la condición de carrera: garantizar que, mientras…",
"En C++ moderno no se llama a lock y unlock a mano : se usa lock_guard , que bloquea en…"
],
"d": 7
}
]
},
{
"id": "t6-2",
"tema": "T6",
"title": "Exclusión mutua con mutex",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Exclusión mutua con mutex",
"sub": "Una sección crítica es un trozo de código que solo un hilo puede ejecutar a la vez (porque toca datos compartidos).",
"d": 6,
"cap": "Una sección crítica es un trozo de código que solo un hilo puede ejecutar a la vez (porque toca datos compartidos)."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Una sección crítica es un trozo de código que solo un hilo puede ejecutar a la vez (porque…",
"Se protege con un mutex (de «exclusión mutua»): el hilo que lo tiene bloqueado ejecuta y los…",
"Lo más seguro es lock_guard<mutex> lk(m); : bloquea al crearse y desbloquea solo al salir del…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Una sección crítica es un trozo de código que solo un hilo puede ejecutar a la vez…",
"Se protege con un mutex (de «exclusión mutua»): el hilo que lo tiene bloqueado ejecuta…",
"Lo más seguro es lock_guard<mutex> lk(m); : bloquea al crearse y desbloquea solo al…"
],
"d": 7
}
]
},
{
"id": "t6-3",
"tema": "T6",
"title": "Productor–consumidor con variable de condición",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Productor–consumidor con variable de condición",
"sub": "Un hilo produce datos y otro los consume , intercambiándolos por un buffer de tamaño máximo N.",
"d": 6,
"cap": "Un hilo produce datos y otro los consume , intercambiándolos por un buffer de tamaño máximo N."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Un hilo produce datos y otro los consume , intercambiándolos por un buffer de tamaño máximo N.",
"Si el buffer está lleno, el productor debe esperar ; si está vacío, el consumidor.",
"Esperar mirando todo el rato malgasta la CPU; en su lugar se usa una variable de condición (…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Un hilo produce datos y otro los consume , intercambiándolos por un buffer de tamaño…",
"Si el buffer está lleno, el productor debe esperar ; si está vacío, el consumidor.",
"Esperar mirando todo el rato malgasta la CPU; en su lugar se usa una variable de…"
],
"d": 7
}
]
},
{
"id": "t6-4",
"tema": "T6",
"title": "Exclusión mutua",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Exclusión mutua",
"sub": "Un mutex asegura que solo un hilo a la vez ejecuta una sección crítica.",
"d": 6,
"cap": "Se bloquea antes de acceder a los datos compartidos y se libera al terminar."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"std::mutex m; y std::lock_guard<std::mutex> g(m); bloquea hasta que sale del ámbito.",
"Bloquear siempre en el mismo orden evita el interbloqueo (deadlock)."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Variables de condición",
"body": "Un hilo espera hasta que se cumpla una condición, y otro hilo lo avisa con notify_one .",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "text",
"head": "Cuidado",
"body": "Un mutex que se bloquea dos veces desde el mismo hilo se bloquea a sí mismo. Usa recursive_mutex solo si es necesario.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Un mutex asegura que solo un hilo a la vez ejecuta una sección crítica.",
"std::mutex m; y std::lock_guard<std::mutex> g(m); bloquea hasta que sale del ámbito.",
"Bloquear siempre en el mismo orden evita el interbloqueo (deadlock)."
],
"d": 7
}
]
},
{
"id": "t6-5",
"tema": "T6",
"title": "Monitores",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Monitores",
"sub": "Un monitor es una clase que encapsula los datos y sus mutex.",
"d": 6,
"cap": "Un monitor es una clase que encapsula los datos y sus mutex."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Un monitor es una clase que encapsula los datos y sus mutex.",
"Los métodos públicos bloquean automáticamente, de forma que el acceso concurrente queda…"
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Un monitor es una clase que encapsula los datos y sus mutex.",
"Los métodos públicos bloquean automáticamente, de forma que el acceso concurrente queda…"
],
"d": 7
}
]
},
{
"id": "t6-7",
"tema": "T6",
"title": "Método paso a paso · Sincronización: mutex…",
"link": "tema-06.html",
"scenes": [
{
"t": "title",
"kick": "T6",
"text": "Método paso a paso · Sincronización: mutex, variables…",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Encuentra los datos compartidos. Todo lo que más de un hilo toque y alguno escriba.",
"Mételos en una clase junto con su mutex: un monitor. Los métodos públicos bloquean; nadie de…",
"Escribe la sección crítica lo más corta posible. Nunca hagas dentro trabajo pesado ni…",
"Si hay que esperar a una condición , usa condition_variable con unique_lock y siempre con…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Usar lock y unlock a mano. Un return o una excepción en medio deja el mutex tomado para siempre. wait sin predicado. Los despertares espurios existen y el hilo seguirá como si la condición se cumpliera. Usar…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Encuentra los datos compartidos. Todo lo que más de un hilo toque y alguno escriba.",
"Mételos en una clase junto con su mutex: un monitor. Los métodos públicos bloquean…",
"Escribe la sección crítica lo más corta posible. Nunca hagas dentro trabajo pesado ni…"
],
"d": 7
}
]
},
{
"id": "t7-1",
"tema": "T7",
"title": "El planificador del sistema operativo en 30 s",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "El planificador del sistema operativo en 30 s",
"sub": "Objetivo: explicar el ciclo de vida de un proceso, los eventos de planificación, el cambio de contexto y los algoritmos…",
"d": 6,
"cap": "Objetivo: explicar el ciclo de vida de un proceso, los eventos de planificación, el cambio de contexto y los algoritmos clásicos de planificación."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"El planificador ( scheduler ) es la parte del sistema operativo que decide qué proceso o hilo…",
"Quien materializa la decisión es el dispatcher : realiza el cambio de contexto , es decir…",
"Toda la información de un proceso vive en su PCB (bloque de control de proceso)…",
"Los estados de un proceso son: nuevo → preparado (listo, esperando CPU) → en ejecución →…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: explicar el ciclo de vida de un proceso, los eventos de planificación, el…",
"El planificador ( scheduler ) es la parte del sistema operativo que decide qué proceso…",
"Quien materializa la decisión es el dispatcher : realiza el cambio de contexto , es…"
],
"d": 7
}
]
},
{
"id": "t7-2",
"tema": "T7",
"title": "Qué mide un planificador",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Qué mide un planificador",
"sub": "Con un solo procesador y varios procesos, el planificador decide a quién le toca la CPU.",
"d": 6,
"cap": "Con un solo procesador y varios procesos, el planificador decide a quién le toca la CPU."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Con un solo procesador y varios procesos, el planificador decide a quién le toca la CPU.",
"Para comparar políticas se usan tres tiempos por proceso: retorno (desde que llega hasta que…",
"La clave de todos los problemas: dibuja el diagrama de Gantt (una línea de tiempo con quién…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Con un solo procesador y varios procesos, el planificador decide a quién le toca la CPU.",
"Para comparar políticas se usan tres tiempos por proceso: retorno (desde que llega…",
"La clave de todos los problemas: dibuja el diagrama de Gantt (una línea de tiempo con…"
],
"d": 7
}
]
},
{
"id": "t7-3",
"tema": "T7",
"title": "FCFS, SJF y Round-Robin en una frase",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "FCFS, SJF y Round-Robin en una frase",
"sub": "FCFS: el primero que llega es el primero que se ejecuta, y termina sin interrupción; sencillo, pero un proceso largo…",
"d": 6,
"cap": "FCFS: el primero que llega es el primero que se ejecuta, y termina sin interrupción; sencillo, pero un proceso largo retrasa a todos (efecto convoy)."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"FCFS: el primero que llega es el primero que se ejecuta, y termina sin interrupción; sencillo…",
"SJF : de los listos, ejecuta el más corto; minimiza el tiempo medio de espera, pero los largos…",
"Round-Robin con cuanto q: cada proceso ejecuta como mucho q y vuelve al final de la cola; da…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"FCFS: el primero que llega es el primero que se ejecuta, y termina sin interrupción…",
"SJF : de los listos, ejecuta el más corto; minimiza el tiempo medio de espera, pero los…",
"Round-Robin con cuanto q: cada proceso ejecuta como mucho q y vuelve al final de la…"
],
"d": 7
}
]
},
{
"id": "t7-4",
"tema": "T7",
"title": "Planificador del sistema operativo",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Planificador del sistema operativo",
"sub": "El planificador decide qué hilo se ejecuta en cada momento.",
"d": 6,
"cap": "En un sistema de tiempo real, esa decisión debe garantizar que cada tarea termina a tiempo."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Expropiativo : un hilo de mayor prioridad puede quitar la CPU al que se ejecuta.",
"No expropiativo : el hilo sigue hasta que cede la CPU voluntariamente."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Prioridades y cambio de contexto",
"body": "El cambio de contexto tiene un coste: guardar y restaurar registros.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"El planificador decide qué hilo se ejecuta en cada momento.",
"Expropiativo : un hilo de mayor prioridad puede quitar la CPU al que se ejecuta.",
"No expropiativo : el hilo sigue hasta que cede la CPU voluntariamente."
],
"d": 7
}
]
},
{
"id": "t7-5",
"tema": "T7",
"title": "Fórmulas y conceptos que hay que saber · El…",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Fórmulas y conceptos que hay que saber · El planificador…",
"sub": "Tiempos que se calculan en los problemas: Las medias se calculan sobre todos los procesos.",
"d": 6,
"cap": "Comparación de los algoritmos: Algoritmo Expulsivo Ventaja Inconveniente FCFS No Simple y justo en el orden Un proceso largo bloquea a todos (efecto…"
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"t_{\\text{retorno}}=t_{\\text{fin}}-t_{\\text{llegada}},\\qquad\nt_{\\text{espera}}=t_{\\text{retorno}}-t_{\\text{CPU}}",
"t_{\\text{respuesta}}=t_{\\text{primera ejecución}}-t_{\\text{llegada}}"
],
"alt": "t_{retorno}=t_{fin}-t_{llegada}…",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "end",
"items": [
"t_{retorno}=t_{fin}-t_{llegada}, t_{espera}=t_{retorno}-t_{CPU}",
"Tiempos que se calculan en los problemas: Las medias se calculan sobre todos los…"
],
"d": 7
}
]
},
{
"id": "t7-6",
"tema": "T7",
"title": "Método paso a paso · El planificador del…",
"link": "tema-07.html",
"scenes": [
{
"t": "title",
"kick": "T7",
"text": "Método paso a paso · El planificador del sistema…",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Para la pregunta de desarrollo, responde en este orden: qué es el planificador, cuándo se…",
"Para un problema de cronograma: dibuja una línea de tiempo, marca las llegadas y ve colocando…",
"Con Round-Robin, lleva una cola explícita: cuando a un proceso se le acaba el quantum vuelve…",
"Calcula los tiempos por proceso y después las medias."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Confundir el planificador (decide) con el dispatcher (ejecuta el cambio). La pregunta de examen suele pedir los dos. Decir que de bloqueado se pasa a ejecución. Se pasa a preparado y de ahí a ejecución cuando…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Para la pregunta de desarrollo, responde en este orden: qué es el planificador, cuándo…",
"Para un problema de cronograma: dibuja una línea de tiempo, marca las llegadas y ve…",
"Con Round-Robin, lleva una cola explícita: cuando a un proceso se le acaba el quantum…"
],
"d": 7
}
]
},
{
"id": "t8-1",
"tema": "T8",
"title": "Planificación en tiempo real: RM, DM, EDF y…",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Planificación en tiempo real: RM, DM, EDF y ejecutivo…",
"sub": "Objetivo: modelar un sistema de tareas periódicas, asignar prioridades, comprobar si el sistema es planificable y…",
"d": 6,
"cap": "Objetivo: modelar un sistema de tareas periódicas, asignar prioridades, comprobar si el sistema es planificable y construir un ejecutivo cíclico."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Un sistema de tiempo real no es un sistema rápido: es un sistema en el que un resultado…",
"Una tarea se modela con cuatro números: el periodo T (cada cuánto se activa), el tiempo de…",
"La utilización U=Σ C_{i}/T_{i} es la fracción de CPU que consume el conjunto. Si U>1 no hay…",
"Rate Monotonic (RM) asigna prioridades fijas por periodo : a menor periodo, mayor prioridad.…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: modelar un sistema de tareas periódicas, asignar prioridades, comprobar si el…",
"Un sistema de tiempo real no es un sistema rápido: es un sistema en el que un resultado…",
"Una tarea se modela con cuatro números: el periodo T (cada cuánto se activa), el tiempo…"
],
"d": 7
}
]
},
{
"id": "t8-2",
"tema": "T8",
"title": "Utilización y las dos cotas",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Utilización y las dos cotas",
"sub": "Una tarea periódica τ_{i} tiene un coste C_{i} (tiempo de CPU) y un periodo T_{i}.",
"d": 6,
"cap": "Una tarea periódica τ_{i} tiene un coste C_{i} (tiempo de CPU) y un periodo T_{i}."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Una tarea periódica τ_{i} tiene un coste C_{i} (tiempo de CPU) y un periodo T_{i}.",
"La fracción de CPU que usa es C_{i}/T_{i}; la suma es la utilización U=Σ C_{i}/T_{i}.",
"Si U>1 es imposible planificar nada."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Una tarea periódica τ_{i} tiene un coste C_{i} (tiempo de CPU) y un periodo T_{i}.",
"La fracción de CPU que usa es C_{i}/T_{i}; la suma es la utilización U=Σ C_{i}/T_{i}.",
"Si U>1 es imposible planificar nada."
],
"d": 7
}
]
},
{
"id": "t8-3",
"tema": "T8",
"title": "Ejecutivo cíclico: hiperperiodo y marco",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Ejecutivo cíclico: hiperperiodo y marco",
"sub": "Un ejecutivo cíclico repite una tabla fija de ejecución.",
"d": 6,
"cap": "Un ejecutivo cíclico repite una tabla fija de ejecución."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Un ejecutivo cíclico repite una tabla fija de ejecución.",
"Se diseña así: el hiperperiodo H=mcm(T_{i}) es lo que tarda en repetirse todo; el marco f debe…",
"Una elección cómoda es f=mcd(T_{i}) si cumple f≥máx C_{i}."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Un ejecutivo cíclico repite una tabla fija de ejecución.",
"Se diseña así: el hiperperiodo H=mcm(T_{i}) es lo que tarda en repetirse todo; el marco…",
"Una elección cómoda es f=mcd(T_{i}) si cumple f≥máx C_{i}."
],
"d": 7
}
]
},
{
"id": "t8-4",
"tema": "T8",
"title": "Tareas periódicas",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Tareas periódicas",
"sub": "Una tarea periódica se repite con un periodo T, tiene un tiempo de cómputo C y un plazo D.",
"d": 6,
"cap": "Su utilización es U=C/T."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"U\\le n\\,(2^{1/n}-1)\\quad\\text{(cota suficiente)}",
"U=\\sum_{i=1}^{n}\\frac{C_i}{T_i}"
],
"alt": "U≤ n(2^{1/n}-1) (cota suficiente)",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "text",
"head": "Rate Monotonic (RM)",
"body": "Asigna más prioridad a la tarea con periodo más corto.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"U≤ n(2^{1/n}-1) (cota suficiente)",
"Una tarea periódica se repite con un periodo T, tiene un tiempo de cómputo C y un plazo…"
],
"d": 7
}
]
},
{
"id": "t8-5",
"tema": "T8",
"title": "Earliest Deadline First (EDF)",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Earliest Deadline First (EDF)",
"sub": "Asigna la prioridad según el plazo más próximo, de forma dinámica.",
"d": 6,
"cap": "Asigna la prioridad según el plazo más próximo, de forma dinámica."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Asigna la prioridad según el plazo más próximo, de forma dinámica.",
"Si la utilización es menor o igual que 1, EDF planifica el conjunto.",
"Su inconveniente es la complejidad y el comportamiento tras una sobrecarga."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "EDF ofrece la mejor utilización, pero en sobrecarga puede fallar muchos plazos a la vez. RM degrada de forma más predecible.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Asigna la prioridad según el plazo más próximo, de forma dinámica.",
"Si la utilización es menor o igual que 1, EDF planifica el conjunto.",
"Su inconveniente es la complejidad y el comportamiento tras una sobrecarga."
],
"d": 7
}
]
},
{
"id": "t8-6",
"tema": "T8",
"title": "Ejecutivo cíclico",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Ejecutivo cíclico",
"sub": "Un ejecutivo cíclico reparte las tareas en un plan fijo sobre un ciclo menor, repetido.",
"d": 6,
"cap": "Un ejecutivo cíclico reparte las tareas en un plan fijo sobre un ciclo menor, repetido."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Un ejecutivo cíclico reparte las tareas en un plan fijo sobre un ciclo menor, repetido.",
"Es sencillo y predecible, pero poco flexible frente a cambios."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Un ejecutivo cíclico reparte las tareas en un plan fijo sobre un ciclo menor, repetido.",
"Es sencillo y predecible, pero poco flexible frente a cambios."
],
"d": 7
}
]
},
{
"id": "t8-7",
"tema": "T8",
"title": "Fórmulas y conceptos que hay que saber ·…",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Fórmulas y conceptos que hay que saber · Planificación en…",
"sub": "Utilización: U=Σ_{i=1}^{n}(C_{i})/(T_{i}).",
"d": 6,
"cap": "Condición necesaria : U≤1."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"U\\le n\\left(2^{1/n}-1\\right)",
"H=\\operatorname{mcm}(T_1,\\dots,T_n),\\qquad\nf \\mid T_i\\ \\ \\forall i,\\qquad f\\ge\\max C_i,\\qquad \\text{n.º de marcos}=\\frac{H}{f}"
],
"alt": "U≤ n(2^{1/n}-1)",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "end",
"items": [
"U≤ n(2^{1/n}-1)",
"Utilización: U=Σ_{i=1}^{n}(C_{i})/(T_{i})."
],
"d": 7
}
]
},
{
"id": "t8-8",
"tema": "T8",
"title": "Método paso a paso · Planificación en tiempo…",
"link": "tema-08.html",
"scenes": [
{
"t": "title",
"kick": "T8",
"text": "Método paso a paso · Planificación en tiempo real: RM…",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Calcula U. Si U>1, el sistema no es planificable y has terminado.",
"Asigna prioridades según el método que pida el enunciado: RM por periodo, DM por plazo.",
"Aplica la cota de Liu-Layland si es RM con D=T. Si se cumple, está garantizado; si no, no…",
"Para EDF con D=T, basta comparar U con 1."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Concluir que un sistema no es planificable porque no cumple la cota de Liu-Layland. Es una condición suficiente , no necesaria: con U=0,9 y periodos armónicos el sistema puede ir perfectamente. Usar RM cuando…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Calcula U. Si U>1, el sistema no es planificable y has terminado.",
"Asigna prioridades según el método que pida el enunciado: RM por periodo, DM por plazo.",
"Aplica la cota de Liu-Layland si es RM con D=T. Si se cumple, está garantizado; si no…"
],
"d": 7
}
]
},
{
"id": "t9-1",
"tema": "T9",
"title": "Tiempos de respuesta, bloqueo y techo de…",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Tiempos de respuesta, bloqueo y techo de prioridad en 30 s",
"sub": "Objetivo: calcular el tiempo de respuesta en el peor caso de cada tarea, incluir el bloqueo por recursos compartidos y…",
"d": 6,
"cap": "Objetivo: calcular el tiempo de respuesta en el peor caso de cada tarea, incluir el bloqueo por recursos compartidos y aplicar el protocolo del techo…"
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"La cota de utilización dice sí o no, pero no cuánto margen hay. El análisis de tiempos de…",
"El tiempo de respuesta de una tarea tiene tres sumandos: su propio cómputo C_{i}, la…",
"El bloqueo es contraintuitivo: una tarea de alta prioridad puede quedarse esperando a una de…",
"Sin protocolo, la inversión puede ser ilimitada : mientras la tarea de baja prioridad tiene el…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: calcular el tiempo de respuesta en el peor caso de cada tarea, incluir el…",
"La cota de utilización dice sí o no, pero no cuánto margen hay. El análisis de tiempos…",
"El tiempo de respuesta de una tarea tiene tres sumandos: su propio cómputo C_{i}, la…"
],
"d": 7
}
]
},
{
"id": "t9-2",
"tema": "T9",
"title": "Tiempo de respuesta en el peor caso",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Tiempo de respuesta en el peor caso",
"sub": "La utilización da una idea, pero para estar seguro se calcula el tiempo de respuesta en el peor caso R_{i}: lo que…",
"d": 6,
"cap": "La utilización da una idea, pero para estar seguro se calcula el tiempo de respuesta en el peor caso R_{i}: lo que tarda la tarea i desde que se…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"La utilización da una idea, pero para estar seguro se calcula el tiempo de respuesta en el…",
"La tarea tarda su propio C_{i}, más el bloqueo B_{i} (si lo hay), más lo que le «roban» las de…",
"Como R_{i} aparece en los dos lados, se resuelve iterando ."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"La utilización da una idea, pero para estar seguro se calcula el tiempo de respuesta en…",
"La tarea tarda su propio C_{i}, más el bloqueo B_{i} (si lo hay), más lo que le «roban»…",
"Como R_{i} aparece en los dos lados, se resuelve iterando ."
],
"d": 7
}
]
},
{
"id": "t9-3",
"tema": "T9",
"title": "Cómo iterar y qué es el bloqueo",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Cómo iterar y qué es el bloqueo",
"sub": "Se empieza con R^{(0)}=C_{i}+B_{i}, se calcula R^{(k+1)}=C_{i}+B_{i}+Σ_{j}⌈ R^{(k)}/T_{j}⌉ C_{j} y se repite hasta que…",
"d": 6,
"cap": "Se empieza con R^{(0)}=C_{i}+B_{i}, se calcula R^{(k+1)}=C_{i}+B_{i}+Σ_{j}⌈ R^{(k)}/T_{j}⌉ C_{j} y se repite hasta que dos valores seguidos coincidan…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Se empieza con R^{(0)}=C_{i}+B_{i}, se calcula R^{(k+1)}=C_{i}+B_{i}+Σ_{j}⌈ R^{(k)}/T_{j}⌉…",
"El bloqueo aparece cuando una tarea poco prioritaria tiene un recurso compartido que necesita…",
"Con el protocolo de techo inmediato (ICPP), el techo de un recurso es la mayor prioridad de…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Se empieza con R^{(0)}=C_{i}+B_{i}, se calcula R^{(k+1)}=C_{i}+B_{i}+Σ_{j}⌈…",
"El bloqueo aparece cuando una tarea poco prioritaria tiene un recurso compartido que…",
"Con el protocolo de techo inmediato (ICPP), el techo de un recurso es la mayor…"
],
"d": 7
}
]
},
{
"id": "t9-4",
"tema": "T9",
"title": "Tiempo de respuesta",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Tiempo de respuesta",
"sub": "El tiempo de respuesta de una tarea es el tiempo desde que se activa hasta que termina, incluyendo interferencias de…",
"d": 6,
"cap": "B_{i} es el bloqueo por recursos y hp(i) el conjunto de tareas de mayor prioridad."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"R_i=C_i+B_i+\\sum_{j\\in hp(i)}\\left\\lceil\\frac{R_i}{T_j}\\right\\rceil C_j"
],
"alt": "R_{i}=C_{i}+B_{i}+Σ_{j∈ hp(i)}⌈(R_{i})/(T_{j})⌉ C_{j}",
"note": "B_{i} es el bloqueo por recursos y hp(i) el conjunto de tareas de mayor prioridad.",
"d": 9,
"cap": "La ecuación se resuelve de forma iterativa hasta converger."
},
{
"t": "text",
"head": "Protocolo de techo de prioridad",
"body": "Un recurso compartido recibe una prioridad igual a la mayor de las tareas que lo usan.",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"R_{i}=C_{i}+B_{i}+Σ_{j∈ hp(i)}⌈(R_{i})/(T_{j})⌉ C_{j}",
"El tiempo de respuesta de una tarea es el tiempo desde que se activa hasta que termina…",
"La ecuación se resuelve de forma iterativa hasta converger."
],
"d": 7
}
]
},
{
"id": "t9-5",
"tema": "T9",
"title": "Bloqueo",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Bloqueo",
"sub": "El tiempo de bloqueo B_{i} se acota con el protocolo elegido.",
"d": 6,
"cap": "El tiempo de bloqueo B_{i} se acota con el protocolo elegido."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"El tiempo de bloqueo B_{i} se acota con el protocolo elegido.",
"Sin protocolo, el bloqueo puede ser ilimitado, y eso invalida cualquier análisis de plazos."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"El tiempo de bloqueo B_{i} se acota con el protocolo elegido.",
"Sin protocolo, el bloqueo puede ser ilimitado, y eso invalida cualquier análisis de…"
],
"d": 7
}
]
},
{
"id": "t9-6",
"tema": "T9",
"title": "Fórmulas y conceptos que hay que saber ·…",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Fórmulas y conceptos que hay que saber · Tiempos de…",
"sub": "Tiempo de respuesta en el peor caso (ecuación de Joseph y Pandya con bloqueo): donde hp(i) es el conjunto de tareas de…",
"d": 6,
"cap": "Se resuelve iterando: hasta que R^{(k+1)}=R^{(k)} (converge: el sistema cumple si además R_{i}≤ D_{i}) o hasta que R^{(k+1)}>D_{i} (no cumple)."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"R_i=C_i+B_i+\\sum_{j\\in hp(i)}\\left\\lceil\\frac{R_i}{T_j}\\right\\rceil C_j",
"R_i^{(0)}=C_i+B_i,\\qquad R_i^{(k+1)}=C_i+B_i+\\sum_{j\\in hp(i)}\\left\\lceil\\frac{R_i^{(k)}}{T_j}\\right\\rceil C_j"
],
"alt": "R_{i}=C_{i}+B_{i}+Σ_{j∈ hp(i)}⌈(R_{i})/(T_{j})⌉ C_{j}",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "tex",
"label": "Y también",
"tex": [
"B_i=\\max\\Big\\{\\,c_{j,O}\\ :\\ \\text{prioridad}(j)<\\text{prioridad}(i)\\ \\wedge\\ \\text{techo}(O)\\ge\\text{prioridad}(i)\\,\\Big\\}"
],
"alt": "B_{i}=máx{c_{j,O} : prioridad(j)<prioridad(i) wedge…",
"d": 7,
"cap": "Estas suelen aparecer en el mismo tipo de ejercicio."
},
{
"t": "end",
"items": [
"R_{i}=C_{i}+B_{i}+Σ_{j∈ hp(i)}⌈(R_{i})/(T_{j})⌉ C_{j}",
"Tiempo de respuesta en el peor caso (ecuación de Joseph y Pandya con bloqueo): donde…"
],
"d": 7
}
]
},
{
"id": "t9-7",
"tema": "T9",
"title": "Método paso a paso · Tiempos de respuesta…",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Método paso a paso · Tiempos de respuesta, bloqueo y…",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Ordena las tareas por prioridad según el método del enunciado: DM es por plazo creciente.",
"Calcula el techo de cada recurso: la prioridad más alta de las tareas que lo usan.",
"Calcula B_{i} de cada tarea: mira las secciones críticas de las tareas menos prioritarias…",
"Itera la ecuación tarea por tarea, de la más prioritaria a la menos. Para la primera no hay…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Incluir en la interferencia a tareas de menor prioridad. En la suma sólo entran las de mayor prioridad. Calcular el bloqueo mirando tareas de mayor prioridad. El bloqueo viene siempre de las de menor…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Ordena las tareas por prioridad según el método del enunciado: DM es por plazo…",
"Calcula el techo de cada recurso: la prioridad más alta de las tareas que lo usan.",
"Calcula B_{i} de cada tarea: mira las secciones críticas de las tareas menos…"
],
"d": 7
}
]
},
{
"id": "t9-8",
"tema": "T9",
"title": "Tiempo de respuesta de τ_B, paso a paso",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Tiempo de respuesta de τ_B, paso a paso",
"sub": "El tiempo de respuesta en el peor caso se calcula por iteración: se parte de C + B y se suman las interferencias de las…",
"d": 6,
"cap": "El tiempo de respuesta en el peor caso se calcula por iteración: se parte de C + B y se suman las interferencias de las tareas más prioritarias hasta…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"El tiempo de respuesta en el peor caso se calcula por iteración: se parte de C + B y se suman…",
"La figura dibuja el peor caso como una línea de tiempo."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Usar división exacta R/T en lugar de ⌈R/T⌉: una activación parcial de τ_A también interfiere y hay que contarla como completa. Parar en la primera iteración que parece razonable. Hay que repetir hasta que el…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"El tiempo de respuesta en el peor caso se calcula por iteración: se parte de C + B y se…",
"La figura dibuja el peor caso como una línea de tiempo."
],
"d": 7
}
]
},
{
"id": "t9-9",
"tema": "T9",
"title": "Tiempo de respuesta iterando: R = C + Σ⌈R/T⌉C",
"link": "tema-09.html",
"scenes": [
{
"t": "title",
"kick": "T9",
"text": "Tiempo de respuesta iterando: R = C + Σ⌈R/T⌉C",
"sub": "El análisis de tiempos de respuesta se resuelve iterando una ecuación hasta que el valor no cambia; aquí un conjunto de…",
"d": 6,
"cap": "El análisis de tiempos de respuesta se resuelve iterando una ecuación hasta que el valor no cambia; aquí un conjunto de tres tareas con RM."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"El análisis de tiempos de respuesta se resuelve iterando una ecuación hasta que el valor no…",
"Vídeos para aprender y practicar",
"Vídeos de YouTube de distintos canales que explican el mismo tema o resuelven ejercicios…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"El análisis de tiempos de respuesta se resuelve iterando una ecuación hasta que el…",
"Vídeos para aprender y practicar",
"Vídeos de YouTube de distintos canales que explican el mismo tema o resuelven…"
],
"d": 7
}
]
},
{
"id": "t10-1",
"tema": "T10",
"title": "Lógica difusa y kNN en 30 s",
"link": "tema-10.html",
"scenes": [
{
"t": "title",
"kick": "T10",
"text": "Lógica difusa y kNN en 30 s",
"sub": "Objetivo: implementar un controlador difuso de Sugeno y un clasificador por vecinos más próximos, que son los dos…",
"d": 6,
"cap": "Objetivo: implementar un controlador difuso de Sugeno y un clasificador por vecinos más próximos, que son los dos algoritmos propios de la asignatura."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"La lógica difusa (Zadeh, 1965) sustituye la pertenencia binaria por un grado de pertenencia…",
"Un sistema difuso tiene tres etapas: fuzzificación (convertir la entrada numérica en grados de…",
"Las funciones de pertenencia más usadas son triangulares y trapezoidales , porque se calculan…",
"En el modelo de Mamdani la salida de cada regla es también un conjunto difuso, y hay que…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Objetivo: implementar un controlador difuso de Sugeno y un clasificador por vecinos más…",
"La lógica difusa (Zadeh, 1965) sustituye la pertenencia binaria por un grado de…",
"Un sistema difuso tiene tres etapas: fuzzificación (convertir la entrada numérica en…"
],
"d": 7
}
]
},
{
"id": "t10-2",
"tema": "T10",
"title": "Lógica difusa: pertenencia parcial",
"link": "tema-10.html",
"scenes": [
{
"t": "title",
"kick": "T10",
"text": "Lógica difusa: pertenencia parcial",
"sub": "En lógica clásica, la temperatura es «alta» o no lo es.",
"d": 6,
"cap": "En lógica clásica, la temperatura es «alta» o no lo es."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"En lógica clásica, la temperatura es «alta» o no lo es.",
"En lógica difusa hay grados: 22 °C puede ser «tibia» con grado 0,6 y «caliente» con grado 0,1.",
"Ese grado entre 0 y 1 es la función de pertenencia μ, que suele ser un triángulo…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"En lógica clásica, la temperatura es «alta» o no lo es.",
"En lógica difusa hay grados: 22 °C puede ser «tibia» con grado 0,6 y «caliente» con…",
"Ese grado entre 0 y 1 es la función de pertenencia μ, que suele ser un triángulo…"
],
"d": 7
}
]
},
{
"id": "t10-3",
"tema": "T10",
"title": "Sugeno y kNN",
"link": "tema-10.html",
"scenes": [
{
"t": "title",
"kick": "T10",
"text": "Sugeno y kNN",
"sub": "Para obtener una salida numérica se combinan las reglas con la media ponderada de Sugeno : z^{*}=(Σ w_{i}z_{i})/(Σ…",
"d": 6,
"cap": "Para obtener una salida numérica se combinan las reglas con la media ponderada de Sugeno : z^{*}=(Σ w_{i}z_{i})/(Σ w_{i}), con z_{i} la salida de…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Para obtener una salida numérica se combinan las reglas con la media ponderada de Sugeno …",
"Fuera de la lógica difusa, el clasificador kNN (k vecinos más cercanos) decide la clase de un…",
"No hay «entrenamiento»: basta guardar los datos, y el coste está en calcular distancias al…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Para obtener una salida numérica se combinan las reglas con la media ponderada de…",
"Fuera de la lógica difusa, el clasificador kNN (k vecinos más cercanos) decide la clase…",
"No hay «entrenamiento»: basta guardar los datos, y el coste está en calcular distancias…"
],
"d": 7
}
]
},
{
"id": "t10-4",
"tema": "T10",
"title": "Lógica difusa",
"link": "tema-10.html",
"scenes": [
{
"t": "title",
"kick": "T10",
"text": "Lógica difusa",
"sub": "La lógica difusa describe variables con grados de pertenencia entre 0 y 1, en lugar de verdadero o falso.",
"d": 6,
"cap": "Es útil cuando las reglas se expresan con lenguaje natural."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Conjuntos difusos con funciones de pertenencia (triangular, trapezoidal).",
"Reglas del tipo «si la temperatura es alta y la presión es baja, entonces...».",
"Defuzzificación : convierte el resultado difuso en un valor concreto, por ejemplo por…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"La lógica difusa describe variables con grados de pertenencia entre 0 y 1, en lugar de…",
"Conjuntos difusos con funciones de pertenencia (triangular, trapezoidal).",
"Reglas del tipo «si la temperatura es alta y la presión es baja, entonces...»."
],
"d": 7
}
]
},
{
"id": "t10-5",
"tema": "T10",
"title": "k-vecinos más cercanos (kNN)",
"link": "tema-10.html",
"scenes": [
{
"t": "title",
"kick": "T10",
"text": "k-vecinos más cercanos (kNN)",
"sub": "KNN clasifica un dato según la clase mayoritaria de sus k vecinos más cercanos en el espacio de atributos.",
"d": 6,
"cap": "No tiene fase de entrenamiento: todo el coste está en la predicción."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"d(x,y)=\\sqrt{\\sum_i (x_i-y_i)^2}"
],
"alt": "d(x,y)=√(Σ_{i} (x_{i}-y_{i})^{2})",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "text",
"head": "Cuidado",
"body": "Los atributos deben normalizarse. Si una variable tiene escala grande, domina la distancia y el resultado queda sesgado.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"d(x,y)=√(Σ_{i} (x_{i}-y_{i})^{2})",
"KNN clasifica un dato según la clase mayoritaria de sus k vecinos más cercanos en el…"
],
"d": 7
}
]
},
{
"id": "t10-6",
"tema": "T10",
"title": "Fórmulas y conceptos que hay que saber · Lógica…",
"link": "tema-10.html",
"scenes": [
{
"t": "title",
"kick": "T10",
"text": "Fórmulas y conceptos que hay que saber · Lógica difusa y kNN",
"sub": "Funciones de pertenencia: Operadores: Y → mín(μ_{1},μ_{2}) (o μ_{1}·μ_{2}) · O → máx(μ_{1},μ_{2}) · NO → 1-μ.",
"d": 6,
"cap": "Defuzzificación de Sugeno (media ponderada): donde w_{i} es el grado de activación de la regla i y z_{i} su salida."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"\\mu_{\\triangle}(x;a,b,c)=\\max\\left(0,\\ \\min\\left(\\frac{x-a}{b-a},\\ \\frac{c-x}{c-b}\\right)\\right)",
"\\mu_{\\square}(x;a,b,c,d)=\\max\\left(0,\\ \\min\\left(\\frac{x-a}{b-a},\\ 1,\\ \\frac{d-x}{d-c}\\right)\\right)"
],
"alt": "μ_{triangle}(x;a,b,c)=máx(0, mín((x-a)/(b-a), (c-x)/(c-b)))",
"note": "",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "tex",
"label": "Y también",
"tex": [
"z^{*}=\\frac{\\displaystyle\\sum_{i=1}^{R} w_i\\,z_i}{\\displaystyle\\sum_{i=1}^{R} w_i}",
"d_{\\text{euclídea}}=\\sqrt{\\sum_{j=1}^{d}(x_j-y_j)^2},\\qquad\nd_{\\text{Manhattan}}=\\sum_{j=1}^{d}|x_j-y_j|"
],
"alt": "z^{*}=(Σ_{i=1}^{R} w_{i}z_{i})/(Σ_{i=1}^{R} w_{i})",
"d": 7,
"cap": "Estas suelen aparecer en el mismo tipo de ejercicio."
},
{
"t": "end",
"items": [
"μ_{triangle}(x;a,b,c)=máx(0, mín((x-a)/(b-a), (c-x)/(c-b)))",
"Funciones de pertenencia: Operadores: Y → mín(μ_{1},μ_{2}) (o μ_{1}·μ_{2}) · O →…"
],
"d": 7
}
]
},
{
"id": "t10-7",
"tema": "T10",
"title": "Método paso a paso · Lógica difusa y kNN",
"link": "tema-10.html",
"scenes": [
{
"t": "title",
"kick": "T10",
"text": "Método paso a paso · Lógica difusa y kNN",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Para un controlador difuso: define los conjuntos de cada entrada (normalmente 3 o 5: bajo…",
"Comprueba la partición: en una partición bien hecha, para cualquier entrada la suma de los…",
"Para kNN: lee los datos, normaliza cada atributo, calcula la distancia del punto nuevo a…",
"Elige k impar en dos clases y prueba varios valores: k pequeño se ajusta al ruido, k grande…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "No normalizar antes de calcular distancias en kNN. Es el error que más distorsiona el resultado. Elegir k par en un problema de dos clases y tener que inventar un criterio de desempate. En Sugeno, sumar las…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Para un controlador difuso: define los conjuntos de cada entrada (normalmente 3 o 5…",
"Comprueba la partición: en una partición bien hecha, para cualquier entrada la suma de…",
"Para kNN: lee los datos, normaliza cada atributo, calcula la distancia del punto nuevo…"
],
"d": 7
}
]
}
];
