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
"cap": "Objetivo: organizar el desarrollo de un programa, manejar con soltura los tipos, la memoria y las funciones de C++, y escribir algoritmos correctos…",
"say": "En un minuto, lo esencial de del problema al programa. Objetivo: organizar el desarrollo de un programa, manejar con soltura los tipos, la memoria y las funciones de C++, y escribir algoritmos correctos desde el principio."
},
{
"t": "img",
"src": "reels-img/t1-1.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, antes de escribir una línea de código hay dos pasos : entender el problema y diseñar la solución. El ciclo completo es análisis → diseño → codificación → pruebas → despliegue → ejecución → modificación, y se repite. El error más caro de un programador novato es empezar por la codificación. Después, una cosa es saber resolver un problema y otra que esa forma de resolverlo sea expresable en un programa. Hay que pensar la solución con las abstracciones que ofrece el lenguaje. Luego, C++ es un lenguaje compilado y de tipado estático : el compilador comprueba los tipos antes de ejecutar nada. Esto detecta muchos errores pronto, a cambio de obligar a declararlo todo. Y por último, la memoria de un programa tiene dos zonas que hay que distinguir siempre: la pila ( stack ), donde viven las variables locales y que se libera sola al salir del ámbito, y el montón ( heap ), donde vive lo reservado con new y que hay que liberar con delete. Todo lo que puedas poner en la pila, ponlo en la pila."
},
{
"t": "end",
"items": [
"Objetivo: organizar el desarrollo de un programa, manejar con soltura los tipos, la…",
"Antes de escribir una línea de código hay dos pasos : entender el problema y diseñar la…",
"Una cosa es saber resolver un problema y otra que esa forma de resolverlo sea…"
],
"d": 7,
"say": "Repasemos. Objetivo: organizar el desarrollo de un programa, manejar con soltura los tipos, la memoria y las funciones de C++, y escribir algoritmos correctos desde el principio. Una cosa es saber resolver un problema y otra que esa forma de resolverlo sea expresable en un programa. Hay que pensar la solución con las abstracciones que ofrece el lenguaje. Con esto ya tienes lo importante de del problema al programa."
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
"cap": "C++ es un lenguaje compilado : escribes .cpp , el compilador lo traduce a un programa que la máquina ejecuta directamente, y por eso es rápido y se…",
"say": "Vamos con qué hace C++ por ti y qué no. C++ es un lenguaje compilado : escribes.cpp, el compilador lo traduce a un programa que la máquina ejecuta directamente, y por eso es rápido y se usa en sistemas de tiempo real. La contrapartida: tú controlas la memoria."
},
{
"t": "mapa",
"head": "Qué hace C++ por ti y qué no",
"items": [
"C++ es un lenguaje compilado : escribes .cpp , el compilador lo traduce a un…",
"La contrapartida: tú controlas la memoria.",
"Cada variable local vive en la pila (stack) y desaparece sola al acabar su…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: C++ es un lenguaje compilado : escribes.cpp, el compilador lo traduce a un programa que la máquina ejecuta directamente, y por eso es rápido y se usa en sistemas de tiempo real. La segunda: la contrapartida: tú controlas la memoria. Y la tercera: cada variable local vive en la pila (stack) y desaparece sola al acabar su bloque; lo que pides con new vive en el montón (heap) y solo se libera con delete.",
"_head": "En pocas ideas",
"_items": [
"C++ es un lenguaje compilado : escribes .cpp , el compilador lo traduce a un programa que la…",
"La contrapartida: tú controlas la memoria.",
"Cada variable local vive en la pila (stack) y desaparece sola al acabar su bloque; lo que…"
]
},
{
"t": "end",
"items": [
"C++ es un lenguaje compilado : escribes .cpp , el compilador lo traduce a un programa…",
"La contrapartida: tú controlas la memoria.",
"Cada variable local vive en la pila (stack) y desaparece sola al acabar su bloque; lo…"
],
"d": 7,
"say": "Repasemos. C++ es un lenguaje compilado : escribes.cpp, el compilador lo traduce a un programa que la máquina ejecuta directamente, y por eso es rápido y se usa en sistemas de tiempo real. La contrapartida: tú controlas la memoria. Con esto ya tienes lo importante de qué hace C++ por ti y qué no."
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
"cap": "Cuando llamas a una función, ¿qué recibe?",
"say": "Vamos con paso de parámetros: valor, referencia y const. Cuando llamas a una función, ¿qué recibe? Por valor ( void f(int x) ) recibe una copia : lo que haga con ella no afecta al original."
},
{
"t": "mapa",
"head": "Paso de parámetros: valor…",
"items": [
"Cuando llamas a una función, ¿qué recibe?",
"Por valor ( void f(int x) ) recibe una copia : lo que haga con ella no afecta…",
"Por referencia ( void f(int &x) ) recibe un alias del original: lo modifica."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: cuando llamas a una función, ¿qué recibe? La segunda: por valor ( void f(int x) ) recibe una copia : lo que haga con ella no afecta al original. Y la tercera: por referencia ( void f(int &x) ) recibe un alias del original: lo modifica.",
"_head": "En pocas ideas",
"_items": [
"Cuando llamas a una función, ¿qué recibe?",
"Por valor ( void f(int x) ) recibe una copia : lo que haga con ella no afecta al original.",
"Por referencia ( void f(int &x) ) recibe un alias del original: lo modifica."
]
},
{
"t": "end",
"items": [
"Cuando llamas a una función, ¿qué recibe?",
"Por valor ( void f(int x) ) recibe una copia : lo que haga con ella no afecta al…",
"Por referencia ( void f(int &x) ) recibe un alias del original: lo modifica."
],
"d": 7,
"say": "Repasemos. Cuando llamas a una función, ¿qué recibe? Por valor ( void f(int x) ) recibe una copia : lo que haga con ella no afecta al original. Con esto ya tienes lo importante de paso de parámetros: valor, referencia y const."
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
"cap": "Llegar tarde equivale a fallar.",
"say": "Vamos con un sistema en tiempo real. Un sistema de tiempo real es aquel en el que el resultado correcto depende del valor lógico y también del instante en que se produce. Llegar tarde equivale a fallar."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, tiempo real estricto (hard): un plazo perdido es un fallo grave (frenos, airbag). Después, tiempo real firme (firm): el resultado tardío no sirve, pero el sistema sigue. Y por último, tiempo real blando (soft): el retraso degrada la calidad, sin fallo crítico (vídeo)."
},
{
"t": "text",
"head": "Del problema al programa",
"body": "Define el problema y sus entradas, salidas y plazos.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Define el problema y sus entradas, salidas y plazos. Descompón en tareas con su periodo y plazo. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"Un sistema de tiempo real es aquel en el que el resultado correcto depende del valor…",
"Tiempo real estricto (hard): un plazo perdido es un fallo grave (frenos, airbag).",
"Tiempo real firme (firm): el resultado tardío no sirve, pero el sistema sigue."
],
"d": 7,
"say": "Repasemos. Un sistema de tiempo real es aquel en el que el resultado correcto depende del valor lógico y también del instante en que se produce. Tiempo real estricto (hard): un plazo perdido es un fallo grave (frenos, airbag). Con esto ya tienes lo importante de un sistema en tiempo real."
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
"cap": "",
"say": "Vamos con método paso a paso · Del problema al programa."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, entiende el problema y escribe a mano un par de casos de ejemplo con su resultado esperado. Serán tus pruebas. Después, diseña la solución en pasos, antes de teclear: qué datos hacen falta, en qué estructura se guardan y qué funciones los transforman. Luego, escribe funciones pequeñas, una por tarea, con nombres que digan lo que hacen. Y por último, decide el paso de parámetros: ¿sólo lo lees? const T&. ¿Lo modificas? T&. ¿Es un tipo pequeño que copias? por valor."
},
{
"t": "text",
"head": "Cuidado",
"body": "Pasar un vector o un string grande por valor sin querer: se copia entero en cada llamada. Devolver una referencia o un puntero a una variable local . Al salir de la función esa memoria ya no es válida. Olvidar…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Pasar un vector o un string grande por valor sin querer: se copia entero en cada llamada. Devolver una referencia o un puntero a una variable local."
},
{
"t": "end",
"items": [
"Entiende el problema y escribe a mano un par de casos de ejemplo con su resultado…",
"Diseña la solución en pasos, antes de teclear: qué datos hacen falta, en qué estructura…",
"Escribe funciones pequeñas , una por tarea, con nombres que digan lo que hacen."
],
"d": 7,
"say": "Repasemos. Entiende el problema y escribe a mano un par de casos de ejemplo con su resultado esperado. Serán tus pruebas. Diseña la solución en pasos, antes de teclear: qué datos hacen falta, en qué estructura se guardan y qué funciones los transforman. Con esto ya tienes lo importante de método paso a paso · Del problema al programa."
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
"cap": "Objetivo: usar los contenedores y las funciones de la STL que entran en el examen, con la hoja de referencia de clases delante.",
"say": "En un minuto, lo esencial de la biblioteca estándar: string, vector y map. Objetivo: usar los contenedores y las funciones de la STL que entran en el examen, con la hoja de referencia de clases delante."
},
{
"t": "img",
"src": "reels-img/t2-1.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, la STL es lo que hace productivo a C++: contenedores, iteradores y algoritmos ya escritos y probados. En el examen se entrega una hoja de referencia con las operaciones de string, vector, map y compañía, así que no hay que memorizar firmas, pero sí saber cuál usar y qué cuesta cada una. Después, string es un vector de caracteres con operaciones de texto: size, substr, find, insert, erase, concatenación con + y comparación con los operadores habituales. La constante string::npos es lo que devuelve find cuando no encuentra nada: compararla es el error clásico. Luego, vector es un array que crece. Acceso por índice en tiempo constante, inserción al final amortizada constante, inserción o borrado en medio O(n). Es el contenedor por defecto: si dudas, vector. Y por último, map guarda pares clave-valor ordenados por clave, con búsqueda, inserción y borrado en O(log n). unordered_map es una tabla hash: O(1) de media pero sin orden. El operator[] de un map crea la entrada si no existe, lo que es comodísimo para contar cosas y peligrosísimo si sólo querías consultar."
},
{
"t": "end",
"items": [
"Objetivo: usar los contenedores y las funciones de la STL que entran en el examen, con…",
"La STL es lo que hace productivo a C++: contenedores, iteradores y algoritmos ya…",
"string es un vector de caracteres con operaciones de texto: size , substr , find …"
],
"d": 7,
"say": "Repasemos. Objetivo: usar los contenedores y las funciones de la STL que entran en el examen, con la hoja de referencia de clases delante. vector es un array que crece. Acceso por índice en tiempo constante, inserción al final amortizada constante, inserción o borrado en medio O(n). Es el contenedor por defecto: si dudas, vector. Con esto ya tienes lo importante de la biblioteca estándar: string, vector y map."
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
"cap": "La biblioteca estándar (STL) te da estructuras ya hechas. string : texto con operaciones ( size , substr , find , insert , erase ). vector : una…",
"say": "Vamos con los contenedores: quién guarda qué. La biblioteca estándar (STL) te da estructuras ya hechas. string : texto con operaciones ( size, substr, find, insert, erase ). vector : una lista que crece sola, con acceso rápido por posición. map : pares clave→valor ordenados por clave (ideal para contar palabras). Conviene saber la diferencia entre v[i] (rápido, pero no comprueba límites : fuera de rango es comportamiento indefinido) y v.at(i) (lanza una excepción out_of_range )."
},
{
"t": "mapa",
"head": "Los contenedores: quién guarda…",
"items": [
"La biblioteca estándar (STL) te da estructuras ya hechas. string : texto con…",
"Conviene saber la diferencia entre v[i] (rápido, pero no comprueba límites …",
"Las posiciones empiezan en 0 ; find devuelve string::npos si no encuentra nada."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: la biblioteca estándar (STL) te da estructuras ya hechas. string : texto con operaciones ( size, substr, find, insert, erase ). vector : una lista que crece sola, con acceso rápido por posición. map : pares clave→valor ordenados por clave (ideal para contar palabras). La segunda: conviene saber la diferencia entre v[i] (rápido, pero no comprueba límites : fuera de rango es comportamiento indefinido) y v.at(i) (lanza una excepción out_of_range ). Y la tercera: las posiciones empiezan en 0; find devuelve string::npos si no encuentra nada.",
"_head": "En pocas ideas",
"_items": [
"La biblioteca estándar (STL) te da estructuras ya hechas. string : texto con operaciones (…",
"Conviene saber la diferencia entre v[i] (rápido, pero no comprueba límites : fuera de rango es…",
"Las posiciones empiezan en 0 ; find devuelve string::npos si no encuentra nada."
]
},
{
"t": "end",
"items": [
"La biblioteca estándar (STL) te da estructuras ya hechas. string : texto con…",
"Conviene saber la diferencia entre v[i] (rápido, pero no comprueba límites : fuera de…",
"Las posiciones empiezan en 0 ; find devuelve string::npos si no encuentra nada."
],
"d": 7,
"say": "Repasemos. Conviene saber la diferencia entre v[i] (rápido, pero no comprueba límites : fuera de rango es comportamiento indefinido) y v.at(i) (lanza una excepción out_of_range ). Las posiciones empiezan en 0; find devuelve string::npos si no encuentra nada. Con esto ya tienes lo importante de los contenedores: quién guarda qué."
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
"cap": "Para recorrer un contenedor, el bucle de rango: for (const auto &x : v) .",
"say": "Vamos con recorrer, ordenar y contar. Para recorrer un contenedor, el bucle de rango: for (const auto &x : v). Para ordenar: sort(v.begin(), v.end())."
},
{
"t": "mapa",
"head": "Recorrer, ordenar y contar",
"items": [
"Para recorrer un contenedor, el bucle de rango: for (const auto &x : v) .",
"Para ordenar: sort(v.begin(), v.end()) .",
"Para contar elementos de una frase se usa un map<string,int> : m[palabra]++…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: para recorrer un contenedor, el bucle de rango: for (const auto &x : v). La segunda: para ordenar: sort(v.begin(), v.end()). Y la tercera: para contar elementos de una frase se usa un map<string,int> : m[palabra]++ crea la entrada con 0 si no existía y suma 1.",
"_head": "En pocas ideas",
"_items": [
"Para recorrer un contenedor, el bucle de rango: for (const auto &x : v) .",
"Para ordenar: sort(v.begin(), v.end()) .",
"Para contar elementos de una frase se usa un map<string,int> : m[palabra]++ crea la entrada…"
]
},
{
"t": "end",
"items": [
"Para recorrer un contenedor, el bucle de rango: for (const auto &x : v) .",
"Para ordenar: sort(v.begin(), v.end()) .",
"Para contar elementos de una frase se usa un map<string,int> : m[palabra]++ crea la…"
],
"d": 7,
"say": "Repasemos. Para recorrer un contenedor, el bucle de rango: for (const auto &x : v). Para ordenar: sort(v.begin(), v.end()). Con esto ya tienes lo importante de recorrer, ordenar y contar."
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
"cap": "",
"say": "Vamos con la biblioteca estándar."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, std::string : cadenas que gestionan su memoria. Se concatenan con + y se comparan con ==. Después, std::vector : vector dinámico con push_back, size() y acceso por índice. Y por último, std::map : diccionario ordenado clave-valor, con búsqueda logarítmica."
},
{
"t": "text",
"head": "Iteradores",
"body": "Un iterador generaliza el puntero.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Un iterador generaliza el puntero. Los contenedores lo ofrecen con begin() y end(), que marca el final sin incluirse. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "text",
"head": "Cuidado",
"body": "Acceder a v[i] fuera de rango no lanza excepción: es comportamiento indefinido. v.at(i) sí comprueba el rango.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Acceder a v[i] fuera de rango no lanza excepción: es comportamiento indefinido. v.at(i) sí comprueba el rango."
},
{
"t": "end",
"items": [
"std::string : cadenas que gestionan su memoria. Se concatenan con + y se comparan con…",
"std::vector : vector dinámico con push_back , size() y acceso por índice.",
"std::map : diccionario ordenado clave-valor, con búsqueda logarítmica."
],
"d": 7,
"say": "Repasemos. std::string : cadenas que gestionan su memoria. Se concatenan con + y se comparan con ==. std::vector : vector dinámico con push_back, size() y acceso por índice. Con esto ya tienes lo importante de la biblioteca estándar."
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
"cap": "",
"say": "Vamos con método paso a paso · La biblioteca estándar: string…."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, elige el contenedor por la operación que más repitas: recorrer o indexar → vector; buscar por clave → map; contar apariciones → map<clave,int>. Después, para leer un fichero: abre, comprueba que se abrió, lee con getline en un while, procesa cada línea y cierra. Luego, para trocear una línea usa stringstream con >>, o find + substr en bucle si el separador no es un espacio. Y por último, para contar con un map: m[clave]++. No hace falta comprobar si existe: operator[] la crea con 0."
},
{
"t": "text",
"head": "Cuidado",
"body": "Comparar el resultado de s.find(...) con -1 o con 0 . Hay que compararlo con string::npos , y ojo: una ocurrencia en la posición 0 es un resultado válido , así que if (s.find(x)) está mal. Usar m[clave] para…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Comparar el resultado de s.find(...) con -1 o con 0. Hay que compararlo con string::npos, y ojo: una ocurrencia en la posición 0 es un resultado válido, así que if (s.find(x)) está mal."
},
{
"t": "end",
"items": [
"Elige el contenedor por la operación que más repitas: recorrer o indexar → vector …",
"Para leer un fichero: abre, comprueba que se abrió, lee con getline en un while …",
"Para trocear una línea usa stringstream con >> , o find + substr en bucle si el…"
],
"d": 7,
"say": "Repasemos. Elige el contenedor por la operación que más repitas: recorrer o indexar → vector; buscar por clave → map; contar apariciones → map<clave,int>. Para leer un fichero: abre, comprueba que se abrió, lee con getline en un while, procesa cada línea y cierra. Con esto ya tienes lo importante de método paso a paso · La biblioteca estándar: string…."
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
"cap": "Objetivo: escribir clases bien formadas: atributos privados, constructores, métodos const, sobrecarga de operadores y gestión de recursos.",
"say": "En un minuto, lo esencial de programación basada en objetos. Objetivo: escribir clases bien formadas: atributos privados, constructores, métodos const, sobrecarga de operadores y gestión de recursos."
},
{
"t": "img",
"src": "reels-img/t3-1.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, la programación basada en objetos (PBO) es usar clases para agrupar datos y las operaciones que actúan sobre ellos, sin herencia todavía. La herencia y el polimorfismo son el tema siguiente, y juntos forman la POO. Después, una clase define un tipo nuevo: sus atributos (el estado) y sus métodos (el comportamiento). La regla de oro es el encapsulamiento : los atributos van private y el acceso pasa por métodos públicos. Así la clase puede garantizar que su estado es siempre válido. Luego, el constructor se llama al crear el objeto y su trabajo es dejarlo en un estado válido. Puede haber varios (sobrecarga): por defecto, con parámetros, de copia. Si no escribes ninguno, el compilador genera uno por defecto; si escribes cualquiera, deja de generarlo. Y por último, la lista de inicialización ( : x_(x), y_(y) ) inicializa los atributos antes de entrar en el cuerpo del constructor. Es más eficiente que asignar dentro y es obligatoria para constantes y referencias."
},
{
"t": "end",
"items": [
"Objetivo: escribir clases bien formadas: atributos privados, constructores, métodos…",
"La programación basada en objetos (PBO) es usar clases para agrupar datos y las…",
"Una clase define un tipo nuevo: sus atributos (el estado) y sus métodos (el…"
],
"d": 7,
"say": "Repasemos. Objetivo: escribir clases bien formadas: atributos privados, constructores, métodos const, sobrecarga de operadores y gestión de recursos. Con esto ya tienes lo importante de programación basada en objetos."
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
"cap": "Una clase es un molde: agrupa atributos (datos) y métodos (funciones que trabajan con ellos).",
"say": "Vamos con clase, objeto y constructor. Una clase es un molde: agrupa atributos (datos) y métodos (funciones que trabajan con ellos). Un objeto es una pieza fabricada con ese molde."
},
{
"t": "mapa",
"head": "Clase, objeto y constructor",
"items": [
"Una clase es un molde: agrupa atributos (datos) y métodos (funciones que…",
"Un objeto es una pieza fabricada con ese molde.",
"Los atributos se declaran private (nadie de fuera los toca) y se ofrece acceso…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: una clase es un molde: agrupa atributos (datos) y métodos (funciones que trabajan con ellos). La segunda: un objeto es una pieza fabricada con ese molde. Y la tercera: los atributos se declaran private (nadie de fuera los toca) y se ofrece acceso con métodos get/set (los get son const : prometen no modificar el objeto).",
"_head": "En pocas ideas",
"_items": [
"Una clase es un molde: agrupa atributos (datos) y métodos (funciones que trabajan con ellos).",
"Un objeto es una pieza fabricada con ese molde.",
"Los atributos se declaran private (nadie de fuera los toca) y se ofrece acceso con métodos…"
]
},
{
"t": "end",
"items": [
"Una clase es un molde: agrupa atributos (datos) y métodos (funciones que trabajan con…",
"Un objeto es una pieza fabricada con ese molde.",
"Los atributos se declaran private (nadie de fuera los toca) y se ofrece acceso con…"
],
"d": 7,
"say": "Repasemos. Una clase es un molde: agrupa atributos (datos) y métodos (funciones que trabajan con ellos). Un objeto es una pieza fabricada con ese molde. Con esto ya tienes lo importante de clase, objeto y constructor."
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
"cap": "Puedes enseñar a tu clase a usar los operadores normales: operator+ para sumar dos puntos, operator== para compararlos, operator<< (como función…",
"say": "Vamos con sobrecarga de operadores y orden de vida. Puedes enseñar a tu clase a usar los operadores normales: operator+ para sumar dos puntos, operator== para compararlos, operator<< (como función amiga) para imprimirlos con cout. Regla útil para trazar un programa: los objetos se construyen en el orden en que se declaran y se destruyen en orden inverso (el último en crearse es el primero en destruirse)."
},
{
"t": "mapa",
"head": "Sobrecarga de operadores y…",
"items": [
"Puedes enseñar a tu clase a usar los operadores normales: operator+ para sumar…",
"Regla útil para trazar un programa: los objetos se construyen en el orden en…",
"Al copiar ( Punto c(b); o pasar por valor) se llama al constructor de copia; si…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: puedes enseñar a tu clase a usar los operadores normales: operator+ para sumar dos puntos, operator== para compararlos, operator<< (como función amiga) para imprimirlos con cout. La segunda: regla útil para trazar un programa: los objetos se construyen en el orden en que se declaran y se destruyen en orden inverso (el último en crearse es el primero en destruirse). Y la tercera: al copiar ( Punto c(b); o pasar por valor) se llama al constructor de copia; si la clase tiene punteros, hay que escribir uno propio (copia profunda) o dos objetos compartirían la misma memoria.",
"_head": "En pocas ideas",
"_items": [
"Puedes enseñar a tu clase a usar los operadores normales: operator+ para sumar dos puntos…",
"Regla útil para trazar un programa: los objetos se construyen en el orden en que se declaran y…",
"Al copiar ( Punto c(b); o pasar por valor) se llama al constructor de copia; si la clase tiene…"
]
},
{
"t": "end",
"items": [
"Puedes enseñar a tu clase a usar los operadores normales: operator+ para sumar dos…",
"Regla útil para trazar un programa: los objetos se construyen en el orden en que se…",
"Al copiar ( Punto c(b); o pasar por valor) se llama al constructor de copia; si la…"
],
"d": 7,
"say": "Repasemos. Puedes enseñar a tu clase a usar los operadores normales: operator+ para sumar dos puntos, operator== para compararlos, operator<< (como función amiga) para imprimirlos con cout. Regla útil para trazar un programa: los objetos se construyen en el orden en que se declaran y se destruyen en orden inverso (el último en crearse es el primero en destruirse). Con esto ya tienes lo importante de sobrecarga de operadores y orden de vida."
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
"cap": "Con private se oculta el estado interno y solo se accede por métodos públicos.",
"say": "Vamos con clases y encapsulación. Una clase agrupa datos y funciones que trabajan sobre ellos. Con private se oculta el estado interno y solo se accede por métodos públicos."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Constructor : inicializa el objeto. Destructor : libera recursos.",
"Métodos const : no modifican el objeto. Conviene marcarlos siempre que sea posible."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, constructor : inicializa el objeto. Destructor : libera recursos. Y por último, métodos const : no modifican el objeto. Conviene marcarlos siempre que sea posible."
},
{
"t": "text",
"head": "Gestión de recursos (RAII)",
"body": "Un objeto adquiere un recurso en su constructor y lo libera en su destructor.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Un objeto adquiere un recurso en su constructor y lo libera en su destructor. Así, al salir de su ámbito, el recurso se libera aunque haya excepciones. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"Una clase agrupa datos y funciones que trabajan sobre ellos.",
"Constructor : inicializa el objeto. Destructor : libera recursos.",
"Métodos const : no modifican el objeto. Conviene marcarlos siempre que sea posible."
],
"d": 7,
"say": "Repasemos. Una clase agrupa datos y funciones que trabajan sobre ellos. Constructor : inicializa el objeto. Destructor : libera recursos. Con esto ya tienes lo importante de clases y encapsulación."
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
"cap": "",
"say": "Vamos con método paso a paso · Programación basada en objetos."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, identifica el estado que la clase debe guardar y hazlo private. Después, escribe los constructores que necesite el enunciado, siempre con lista de inicialización. Luego, marca const todos los métodos que no modifiquen el objeto, empezando por los getters. Y por último, si la clase reserva memoria, escribe destructor, constructor de copia y operator=; si no reserva nada, no escribas ninguno y deja los del compilador."
},
{
"t": "text",
"head": "Cuidado",
"body": "Poner los atributos public «para no escribir getters ». Rompe el encapsulamiento y es lo primero que se penaliza. Asignar en el cuerpo del constructor en lugar de usar la lista de inicialización: con atributos…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Poner los atributos public «para no escribir getters ». Rompe el encapsulamiento y es lo primero que se penaliza."
},
{
"t": "end",
"items": [
"Identifica el estado que la clase debe guardar y hazlo private .",
"Escribe los constructores que necesite el enunciado, siempre con lista de…",
"Marca const todos los métodos que no modifiquen el objeto, empezando por los getters ."
],
"d": 7,
"say": "Repasemos. Identifica el estado que la clase debe guardar y hazlo private. Escribe los constructores que necesite el enunciado, siempre con lista de inicialización. Con esto ya tienes lo importante de método paso a paso · Programación basada en objetos."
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
"cap": "Objetivo: usar herencia, métodos virtuales y clases abstractas, y entender qué decide el compilador y qué se decide en ejecución.",
"say": "En un minuto, lo esencial de programación orientada a objetos: herencia y polimorfismo. Objetivo: usar herencia, métodos virtuales y clases abstractas, y entender qué decide el compilador y qué se decide en ejecución."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, la herencia expresa una relación « es un »: un Coche es un Vehiculo. La clase derivada hereda atributos y métodos de la base y puede añadir los suyos o redefinir los que necesite. Después, si la relación es « tiene un » (un coche tiene un motor), lo correcto no es heredar sino componer : poner un atributo. Confundir las dos es el error de diseño más frecuente. Luego, el acceso protected aparece aquí: es como private pero visible para las clases derivadas. La herencia pública ( class Coche : public Vehiculo ) es la que corresponde a «es un»; es la que se usa prácticamente siempre. Y por último, al construir un objeto derivado se llama primero al constructor de la base y luego al de la derivada; al destruirlo, al revés. Si la base no tiene constructor por defecto, hay que llamarla explícitamente en la lista de inicialización."
},
{
"t": "end",
"items": [
"Objetivo: usar herencia, métodos virtuales y clases abstractas, y entender qué decide…",
"La herencia expresa una relación « es un »: un Coche es un Vehiculo . La clase derivada…",
"Si la relación es « tiene un » (un coche tiene un motor), lo correcto no es heredar…"
],
"d": 7,
"say": "Repasemos. Objetivo: usar herencia, métodos virtuales y clases abstractas, y entender qué decide el compilador y qué se decide en ejecución. La herencia expresa una relación « es un »: un Coche es un Vehiculo. La clase derivada hereda atributos y métodos de la base y puede añadir los suyos o redefinir los que necesite. Con esto ya tienes lo importante de programación orientada a objetos: herencia y polimorfismo."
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
"cap": "Una clase derivada hereda atributos y métodos de la base y añade o cambia los suyos ( class Circulo : public Figura ).",
"say": "Vamos con herencia y métodos virtuales. Una clase derivada hereda atributos y métodos de la base y añade o cambia los suyos ( class Circulo : public Figura ). El polimorfismo permite tratar objetos distintos por su interfaz común: un vector<Figura*> puede contener círculos y rectángulos, y al llamar f->area() se ejecuta la versión del objeto real, no la del puntero."
},
{
"t": "img",
"src": "reels-img/t4-2.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen."
},
{
"t": "mapa",
"head": "Herencia y métodos virtuales",
"items": [
"Una clase derivada hereda atributos y métodos de la base y añade o cambia los…",
"El polimorfismo permite tratar objetos distintos por su interfaz común: un…",
"Esto solo funciona si el método es virtual en la base."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: una clase derivada hereda atributos y métodos de la base y añade o cambia los suyos ( class Circulo : public Figura ). La segunda: el polimorfismo permite tratar objetos distintos por su interfaz común: un vector<Figura*> puede contener círculos y rectángulos, y al llamar f->area() se ejecuta la versión del objeto real, no la del puntero. Y la tercera: esto solo funciona si el método es virtual en la base.",
"_head": "En pocas ideas",
"_items": [
"Una clase derivada hereda atributos y métodos de la base y añade o cambia los suyos ( class…",
"El polimorfismo permite tratar objetos distintos por su interfaz común: un vector<Figura*>…",
"Esto solo funciona si el método es virtual en la base."
]
},
{
"t": "end",
"items": [
"Una clase derivada hereda atributos y métodos de la base y añade o cambia los suyos (…",
"El polimorfismo permite tratar objetos distintos por su interfaz común: un…",
"Esto solo funciona si el método es virtual en la base."
],
"d": 7,
"say": "Repasemos. Una clase derivada hereda atributos y métodos de la base y añade o cambia los suyos ( class Circulo : public Figura ). Esto solo funciona si el método es virtual en la base. Con esto ya tienes lo importante de herencia y métodos virtuales."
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
"cap": "Si borras un objeto derivado a través de un puntero a la base ( Figura *f = new Circulo(2); delete f; ), C++ decide qué destructor llamar según el…",
"say": "Vamos con el destructor virtual. Si borras un objeto derivado a través de un puntero a la base ( Figura *f = new Circulo(2); delete f; ), C++ decide qué destructor llamar según el tipo del puntero, salvo que el destructor sea virtual. Sin virtual se ejecuta solo ~Figura() y el ~Circulo() no, así que lo propio del círculo (por ejemplo memoria dinámica) no se libera : fuga de memoria o comportamiento indefinido."
},
{
"t": "mapa",
"head": "El destructor virtual",
"items": [
"Si borras un objeto derivado a través de un puntero a la base ( Figura *f = new…",
"Sin virtual se ejecuta solo ~Figura() y el ~Circulo() no, así que lo propio del…",
"Regla: toda clase pensada para ser base de otras lleva destructor virtual ."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: si borras un objeto derivado a través de un puntero a la base ( Figura *f = new Circulo(2); delete f; ), C++ decide qué destructor llamar según el tipo del puntero, salvo que el destructor sea virtual. La segunda: sin virtual se ejecuta solo ~Figura() y el ~Circulo() no, así que lo propio del círculo (por ejemplo memoria dinámica) no se libera : fuga de memoria o comportamiento indefinido. Y la tercera: regla: toda clase pensada para ser base de otras lleva destructor virtual.",
"_head": "En pocas ideas",
"_items": [
"Si borras un objeto derivado a través de un puntero a la base ( Figura *f = new Circulo(2)…",
"Sin virtual se ejecuta solo ~Figura() y el ~Circulo() no, así que lo propio del círculo (por…",
"Regla: toda clase pensada para ser base de otras lleva destructor virtual ."
]
},
{
"t": "end",
"items": [
"Si borras un objeto derivado a través de un puntero a la base ( Figura *f = new…",
"Sin virtual se ejecuta solo ~Figura() y el ~Circulo() no, así que lo propio del círculo…",
"Regla: toda clase pensada para ser base de otras lleva destructor virtual ."
],
"d": 7,
"say": "Repasemos. Sin virtual se ejecuta solo ~Figura() y el ~Circulo() no, así que lo propio del círculo (por ejemplo memoria dinámica) no se libera : fuga de memoria o comportamiento indefinido. Regla: toda clase pensada para ser base de otras lleva destructor virtual. Con esto ya tienes lo importante de el destructor virtual."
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
"cap": "La clase derivada es un caso particular de la base.",
"say": "Vamos con herencia. La herencia permite crear una clase a partir de otra, reutilizando su código. La clase derivada es un caso particular de la base."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Herencia pública : la derivada es un subtipo de la base.",
"Los métodos virtual permiten redefinir comportamiento en la derivada."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, herencia pública : la derivada es un subtipo de la base. Y por último, los métodos virtual permiten redefinir comportamiento en la derivada."
},
{
"t": "text",
"head": "Polimorfismo",
"body": "Con un puntero o referencia a la base, la llamada a un método virtual ejecuta la versión del objeto real.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Con un puntero o referencia a la base, la llamada a un método virtual ejecuta la versión del objeto real. Así se escribe código que trabaja con objetos distintos sin conocer su tipo exacto. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"La herencia permite crear una clase a partir de otra, reutilizando su código.",
"Herencia pública : la derivada es un subtipo de la base.",
"Los métodos virtual permiten redefinir comportamiento en la derivada."
],
"d": 7,
"say": "Repasemos. La herencia permite crear una clase a partir de otra, reutilizando su código. Herencia pública : la derivada es un subtipo de la base. Con esto ya tienes lo importante de herencia."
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
"cap": "Una llamada virtual se resuelve en tiempo de ejecución con una tabla de funciones.",
"say": "Vamos con coste del polimorfismo. Una llamada virtual se resuelve en tiempo de ejecución con una tabla de funciones. Tiene un pequeño coste, que en sistemas de tiempo real puede importar y ha de tenerse en cuenta."
},
{
"t": "mapa",
"head": "Coste del polimorfismo",
"items": [
"Una llamada virtual se resuelve en tiempo de ejecución con una tabla de…",
"Tiene un pequeño coste, que en sistemas de tiempo real puede importar y ha de…"
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: una llamada virtual se resuelve en tiempo de ejecución con una tabla de funciones. La segunda: tiene un pequeño coste, que en sistemas de tiempo real puede importar y ha de tenerse en cuenta.",
"_head": "En pocas ideas",
"_items": [
"Una llamada virtual se resuelve en tiempo de ejecución con una tabla de funciones.",
"Tiene un pequeño coste, que en sistemas de tiempo real puede importar y ha de tenerse en…"
]
},
{
"t": "end",
"items": [
"Una llamada virtual se resuelve en tiempo de ejecución con una tabla de funciones.",
"Tiene un pequeño coste, que en sistemas de tiempo real puede importar y ha de tenerse…"
],
"d": 7,
"say": "Repasemos. Una llamada virtual se resuelve en tiempo de ejecución con una tabla de funciones. Tiene un pequeño coste, que en sistemas de tiempo real puede importar y ha de tenerse en cuenta. Con esto ya tienes lo importante de coste del polimorfismo."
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
"cap": "",
"say": "Vamos con método paso a paso · Programación orientada a objetos…."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, decide si hay herencia: pregúntate si es «es un» o «tiene un». Si es «tiene un», compón. Después, pon en la base lo común y declara virtual todo lo que cada derivada vaya a hacer de forma distinta. Luego, destructor virtual en la base, siempre que vaya a usarse polimórficamente. Y por último, en cada derivada, llama al constructor de la base en la lista de inicialización y marca los métodos redefinidos con override."
},
{
"t": "text",
"head": "Cuidado",
"body": "Olvidar virtual en el método de la base. El código compila y se ejecuta, pero siempre llama a la versión de la base: es el fallo más difícil de ver. Olvidar el destructor virtual . No da ningún error visible…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Olvidar virtual en el método de la base. El código compila y se ejecuta, pero siempre llama a la versión de la base: es el fallo más difícil de ver."
},
{
"t": "end",
"items": [
"Decide si hay herencia: pregúntate si es «es un» o «tiene un». Si es «tiene un», compón.",
"Pon en la base lo común y declara virtual todo lo que cada derivada vaya a hacer de…",
"Destructor virtual en la base, siempre que vaya a usarse polimórficamente."
],
"d": 7,
"say": "Repasemos. Decide si hay herencia: pregúntate si es «es un» o «tiene un». Si es «tiene un», compón. Pon en la base lo común y declara virtual todo lo que cada derivada vaya a hacer de forma distinta. Con esto ya tienes lo importante de método paso a paso · Programación orientada a objetos…."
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
"cap": "Objetivo: lanzar hilos, pasarles parámetros y recoger resultados, y entender por qué la ejecución intercalada rompe el código secuencial.",
"say": "En un minuto, lo esencial de concurrencia: hilos en C++11. Objetivo: lanzar hilos, pasarles parámetros y recoger resultados, y entender por qué la ejecución intercalada rompe el código secuencial."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, un programa concurrente es un programa con varios «main» a la vez. Cada hilo ejecuta una función y, dentro de ella, el código es secuencial; pero cada hilo avanza a su ritmo y el orden en que se intercalan sus instrucciones es impredecible. Después, la distinción que hay que tener clara: proceso = hilos + recursos. Un proceso tiene su propio espacio de memoria; los hilos de un mismo proceso comparten la memoria. Por eso comunicarse entre hilos es barato y por eso aparecen las condiciones de carrera. Luego, un hilo se crea construyendo un objeto std::thread con la función que debe ejecutar y sus argumentos. El hilo empieza a ejecutarse inmediatamente, en paralelo con el que lo creó. Y por último, antes de destruir un thread hay que decidir qué hacer con él: join() espera a que termine, detach() lo desliga y lo deja corriendo por su cuenta. Si no haces ninguna de las dos, el destructor llama a terminate() y el programa aborta."
},
{
"t": "end",
"items": [
"Objetivo: lanzar hilos, pasarles parámetros y recoger resultados, y entender por qué la…",
"Un programa concurrente es un programa con varios «main» a la vez. Cada hilo ejecuta…",
"La distinción que hay que tener clara: proceso = hilos + recursos . Un proceso tiene su…"
],
"d": 7,
"say": "Repasemos. Objetivo: lanzar hilos, pasarles parámetros y recoger resultados, y entender por qué la ejecución intercalada rompe el código secuencial. Un hilo se crea construyendo un objeto std::thread con la función que debe ejecutar y sus argumentos. El hilo empieza a ejecutarse inmediatamente, en paralelo con el que lo creó. Con esto ya tienes lo importante de concurrencia: hilos en C++11."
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
"cap": "Un hilo es una línea de ejecución dentro de un programa.",
"say": "Vamos con qué es un hilo y para qué sirve. Un hilo es una línea de ejecución dentro de un programa. Con varios hilos, el programa puede hacer cosas a la vez (en varios núcleos) o repartir el tiempo de un núcleo entre ellas."
},
{
"t": "mapa",
"head": "Qué es un hilo y para qué sirve",
"items": [
"Un hilo es una línea de ejecución dentro de un programa.",
"Con varios hilos, el programa puede hacer cosas a la vez (en varios núcleos) o…",
"Se lanza con thread h(funcion, args…) y se espera su final con h.join() (si no…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: un hilo es una línea de ejecución dentro de un programa. La segunda: con varios hilos, el programa puede hacer cosas a la vez (en varios núcleos) o repartir el tiempo de un núcleo entre ellas. Y la tercera: se lanza con thread h(funcion, args…) y se espera su final con h.join() (si no se hace join, el programa se aborta).",
"_head": "En pocas ideas",
"_items": [
"Un hilo es una línea de ejecución dentro de un programa.",
"Con varios hilos, el programa puede hacer cosas a la vez (en varios núcleos) o repartir el…",
"Se lanza con thread h(funcion, args…) y se espera su final con h.join() (si no se hace join …"
]
},
{
"t": "end",
"items": [
"Un hilo es una línea de ejecución dentro de un programa.",
"Con varios hilos, el programa puede hacer cosas a la vez (en varios núcleos) o repartir…",
"Se lanza con thread h(funcion, args…) y se espera su final con h.join() (si no se hace…"
],
"d": 7,
"say": "Repasemos. Un hilo es una línea de ejecución dentro de un programa. Con varios hilos, el programa puede hacer cosas a la vez (en varios núcleos) o repartir el tiempo de un núcleo entre ellas. Con esto ya tienes lo importante de qué es un hilo y para qué sirve."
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
"cap": "Cuando dos hilos modifican la misma variable sin protección hay una condición de carrera : ++n no es una operación única, sino leer, sumar y…",
"say": "Vamos con condiciones de carrera y ley de Amdahl. Cuando dos hilos modifican la misma variable sin protección hay una condición de carrera : ++n no es una operación única, sino leer, sumar y escribir, y dos hilos pueden leer el mismo valor y pisarse (se pierden incrementos). El resultado es impredecible y cambia de una ejecución a otra."
},
{
"t": "img",
"src": "reels-img/t5-3.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen."
},
{
"t": "mapa",
"head": "Condiciones de carrera y ley de…",
"items": [
"Cuando dos hilos modifican la misma variable sin protección hay una condición…",
"El resultado es impredecible y cambia de una ejecución a otra.",
"Se arregla con exclusión mutua ( mutex ) o con tipos atomic ."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: cuando dos hilos modifican la misma variable sin protección hay una condición de carrera : ++n no es una operación única, sino leer, sumar y escribir, y dos hilos pueden leer el mismo valor y pisarse (se pierden incrementos). La segunda: el resultado es impredecible y cambia de una ejecución a otra. Y la tercera: se arregla con exclusión mutua ( mutex ) o con tipos atomic.",
"_head": "En pocas ideas",
"_items": [
"Cuando dos hilos modifican la misma variable sin protección hay una condición de carrera : ++n…",
"El resultado es impredecible y cambia de una ejecución a otra.",
"Se arregla con exclusión mutua ( mutex ) o con tipos atomic ."
]
},
{
"t": "end",
"items": [
"Cuando dos hilos modifican la misma variable sin protección hay una condición de…",
"El resultado es impredecible y cambia de una ejecución a otra.",
"Se arregla con exclusión mutua ( mutex ) o con tipos atomic ."
],
"d": 7,
"say": "Repasemos. El resultado es impredecible y cambia de una ejecución a otra. Se arregla con exclusión mutua ( mutex ) o con tipos atomic. Con esto ya tienes lo importante de condiciones de carrera y ley de Amdahl."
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
"cap": "C++11 incluye std::thread para crearlos y esperar a su final con join() .",
"say": "Vamos con hilos en C++11. Un hilo es un flujo de ejecución que comparte la memoria con el proceso. C++11 incluye std::thread para crearlos y esperar a su final con join()."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"std::thread t(f); crea un hilo que ejecuta f .",
"t.join() espera a que termine. t.detach() lo deja libre."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, std::thread t(f); crea un hilo que ejecuta f. Y por último, t.join() espera a que termine. t.detach() lo deja libre."
},
{
"t": "text",
"head": "Condiciones de carrera",
"body": "Dos hilos que acceden a la misma variable y al menos uno la escribe, sin sincronizar, producen una condición de carrera.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Dos hilos que acceden a la misma variable y al menos uno la escribe, sin sincronizar, producen una condición de carrera. El resultado depende del orden de ejecución, y eso es imposible de reproducir fácilmente. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "text",
"head": "Cuidado",
"body": "Si el objeto std::thread se destruye sin join ni detach, el programa termina. Hay que cerrar siempre el hilo.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Si el objeto std::thread se destruye sin join ni detach, el programa termina. Hay que cerrar siempre el hilo."
},
{
"t": "end",
"items": [
"Un hilo es un flujo de ejecución que comparte la memoria con el proceso.",
"std::thread t(f); crea un hilo que ejecuta f .",
"t.join() espera a que termine. t.detach() lo deja libre."
],
"d": 7,
"say": "Repasemos. Un hilo es un flujo de ejecución que comparte la memoria con el proceso. std::thread t(f); crea un hilo que ejecuta f. Con esto ya tienes lo importante de hilos en C++11."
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
"cap": "std::atomic garantiza que una operación de lectura o escritura sobre una variable se hace de forma indivisible.",
"say": "Vamos con atomicidad. std::atomic garantiza que una operación de lectura o escritura sobre una variable se hace de forma indivisible. Es más ligero que un mutex para una sola variable."
},
{
"t": "mapa",
"head": "Atomicidad",
"items": [
"std::atomic garantiza que una operación de lectura o escritura sobre una…",
"Es más ligero que un mutex para una sola variable."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: std::atomic garantiza que una operación de lectura o escritura sobre una variable se hace de forma indivisible. La segunda: es más ligero que un mutex para una sola variable.",
"_head": "En pocas ideas",
"_items": [
"std::atomic garantiza que una operación de lectura o escritura sobre una variable se hace de…",
"Es más ligero que un mutex para una sola variable."
]
},
{
"t": "end",
"items": [
"std::atomic garantiza que una operación de lectura o escritura sobre una variable se…",
"Es más ligero que un mutex para una sola variable."
],
"d": 7,
"say": "Repasemos. std::atomic garantiza que una operación de lectura o escritura sobre una variable se hace de forma indivisible. Es más ligero que un mutex para una sola variable. Con esto ya tienes lo importante de atomicidad."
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
"cap": "",
"say": "Vamos con método paso a paso · Concurrencia: hilos en C++11."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, identifica el trabajo que puede hacerse en paralelo y escríbelo como una función que no dependa del orden: idealmente, cada hilo trabaja sobre una parte distinta de los datos. Después, escribe la función del hilo con los parámetros que necesita y los resultados por referencia. Luego, lanza los hilos, normalmente en un vector<thread> con emplace_back. Y por último, haz join() de todos antes de leer los resultados. Hasta ese momento, los resultados no son fiables."
},
{
"t": "text",
"head": "Cuidado",
"body": "Olvidar join() o detach() : el programa aborta al destruir el objeto thread . Pasar una referencia sin ref() : el hilo recibe una copia y el resultado nunca llega al original. Si la función espera int& , ni…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Olvidar join() o detach() : el programa aborta al destruir el objeto thread. Pasar una referencia sin ref() : el hilo recibe una copia y el resultado nunca llega al original."
},
{
"t": "end",
"items": [
"Identifica el trabajo que puede hacerse en paralelo y escríbelo como una función que no…",
"Escribe la función del hilo con los parámetros que necesita y los resultados por…",
"Lanza los hilos , normalmente en un vector<thread> con emplace_back ."
],
"d": 7,
"say": "Repasemos. Identifica el trabajo que puede hacerse en paralelo y escríbelo como una función que no dependa del orden: idealmente, cada hilo trabaja sobre una parte distinta de los datos. Escribe la función del hilo con los parámetros que necesita y los resultados por referencia. Con esto ya tienes lo importante de método paso a paso · Concurrencia: hilos en C++11."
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
"cap": "Objetivo: proteger los datos compartidos, hacer que un hilo espere a otro y diseñar clases seguras entre hilos (monitores).",
"say": "En un minuto, lo esencial de sincronización: mutex, variables de condición y monitores. Objetivo: proteger los datos compartidos, hacer que un hilo espere a otro y diseñar clases seguras entre hilos (monitores)."
},
{
"t": "img",
"src": "reels-img/t6-1.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, la exclusión mutua es la solución a la condición de carrera: garantizar que, mientras un hilo está en la sección crítica, ningún otro entra. El mecanismo básico es el mutex ( mutual exclusion ), con dos operaciones: lock y unlock. Después, en C++ moderno no se llama a lock y unlock a mano : se usa lock_guard, que bloquea en su constructor y desbloquea en su destructor (RAII). Así el mutex se libera aunque se salga de la función por un return o por una excepción. Luego, unique_lock es un lock_guard más flexible: se puede desbloquear y volver a bloquear, y es el que exigen las variables de condición. Y por último, un mutex resuelve «no entréis a la vez», pero no «espera a que haya datos». Para eso está la variable de condición ( condition_variable ): un hilo hace wait y queda dormido sin consumir CPU hasta que otro hilo hace notify_one o notify_all."
},
{
"t": "end",
"items": [
"Objetivo: proteger los datos compartidos, hacer que un hilo espere a otro y diseñar…",
"La exclusión mutua es la solución a la condición de carrera: garantizar que, mientras…",
"En C++ moderno no se llama a lock y unlock a mano : se usa lock_guard , que bloquea en…"
],
"d": 7,
"say": "Repasemos. Objetivo: proteger los datos compartidos, hacer que un hilo espere a otro y diseñar clases seguras entre hilos (monitores). unique_lock es un lock_guard más flexible: se puede desbloquear y volver a bloquear, y es el que exigen las variables de condición. Con esto ya tienes lo importante de sincronización: mutex, variables de condición y monitores."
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
"cap": "Una sección crítica es un trozo de código que solo un hilo puede ejecutar a la vez (porque toca datos compartidos).",
"say": "Vamos con exclusión mutua con mutex. Una sección crítica es un trozo de código que solo un hilo puede ejecutar a la vez (porque toca datos compartidos). Se protege con un mutex (de «exclusión mutua»): el hilo que lo tiene bloqueado ejecuta y los demás esperan a que lo suelte."
},
{
"t": "mapa",
"head": "Exclusión mutua con mutex",
"items": [
"Una sección crítica es un trozo de código que solo un hilo puede ejecutar a la…",
"Se protege con un mutex (de «exclusión mutua»): el hilo que lo tiene bloqueado…",
"Lo más seguro es lock_guard<mutex> lk(m); : bloquea al crearse y desbloquea…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: una sección crítica es un trozo de código que solo un hilo puede ejecutar a la vez (porque toca datos compartidos). La segunda: se protege con un mutex (de «exclusión mutua»): el hilo que lo tiene bloqueado ejecuta y los demás esperan a que lo suelte. Y la tercera: lo más seguro es lock_guard<mutex> lk(m); : bloquea al crearse y desbloquea solo al salir del ámbito, incluso si hay una excepción.",
"_head": "En pocas ideas",
"_items": [
"Una sección crítica es un trozo de código que solo un hilo puede ejecutar a la vez (porque…",
"Se protege con un mutex (de «exclusión mutua»): el hilo que lo tiene bloqueado ejecuta y los…",
"Lo más seguro es lock_guard<mutex> lk(m); : bloquea al crearse y desbloquea solo al salir del…"
]
},
{
"t": "end",
"items": [
"Una sección crítica es un trozo de código que solo un hilo puede ejecutar a la vez…",
"Se protege con un mutex (de «exclusión mutua»): el hilo que lo tiene bloqueado ejecuta…",
"Lo más seguro es lock_guard<mutex> lk(m); : bloquea al crearse y desbloquea solo al…"
],
"d": 7,
"say": "Repasemos. Una sección crítica es un trozo de código que solo un hilo puede ejecutar a la vez (porque toca datos compartidos). Se protege con un mutex (de «exclusión mutua»): el hilo que lo tiene bloqueado ejecuta y los demás esperan a que lo suelte. Con esto ya tienes lo importante de exclusión mutua con mutex."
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
"cap": "Un hilo produce datos y otro los consume , intercambiándolos por un buffer de tamaño máximo N.",
"say": "Vamos con productor–consumidor con variable de condición. Un hilo produce datos y otro los consume, intercambiándolos por un buffer de tamaño máximo N. Si el buffer está lleno, el productor debe esperar; si está vacío, el consumidor."
},
{
"t": "mapa",
"head": "Productor–consumidor con…",
"items": [
"Un hilo produce datos y otro los consume , intercambiándolos por un buffer de…",
"Si el buffer está lleno, el productor debe esperar ; si está vacío, el…",
"Esperar mirando todo el rato malgasta la CPU; en su lugar se usa una variable…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: un hilo produce datos y otro los consume, intercambiándolos por un buffer de tamaño máximo N. La segunda: si el buffer está lleno, el productor debe esperar; si está vacío, el consumidor. Y la tercera: esperar mirando todo el rato malgasta la CPU; en su lugar se usa una variable de condición ( cv.wait(lk, condicion) ): el hilo se duerme hasta que otro llame a cv.notify_all(), y al despertar vuelve a comprobar la condición.",
"_head": "En pocas ideas",
"_items": [
"Un hilo produce datos y otro los consume , intercambiándolos por un buffer de tamaño máximo N.",
"Si el buffer está lleno, el productor debe esperar ; si está vacío, el consumidor.",
"Esperar mirando todo el rato malgasta la CPU; en su lugar se usa una variable de condición (…"
]
},
{
"t": "end",
"items": [
"Un hilo produce datos y otro los consume , intercambiándolos por un buffer de tamaño…",
"Si el buffer está lleno, el productor debe esperar ; si está vacío, el consumidor.",
"Esperar mirando todo el rato malgasta la CPU; en su lugar se usa una variable de…"
],
"d": 7,
"say": "Repasemos. Un hilo produce datos y otro los consume, intercambiándolos por un buffer de tamaño máximo N. Si el buffer está lleno, el productor debe esperar; si está vacío, el consumidor. Con esto ya tienes lo importante de productor–consumidor con variable de condición."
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
"cap": "Se bloquea antes de acceder a los datos compartidos y se libera al terminar.",
"say": "Vamos con exclusión mutua. Un mutex asegura que solo un hilo a la vez ejecuta una sección crítica. Se bloquea antes de acceder a los datos compartidos y se libera al terminar."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"std::mutex m; y std::lock_guard<std::mutex> g(m); bloquea hasta que sale del ámbito.",
"Bloquear siempre en el mismo orden evita el interbloqueo (deadlock)."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, std::mutex m; y std::lock_guard<std::mutex> g(m); bloquea hasta que sale del ámbito. Y por último, bloquear siempre en el mismo orden evita el interbloqueo (deadlock)."
},
{
"t": "text",
"head": "Variables de condición",
"body": "Un hilo espera hasta que se cumpla una condición, y otro hilo lo avisa con notify_one .",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Un hilo espera hasta que se cumpla una condición, y otro hilo lo avisa con notify_one. Así no se gasta CPU en espera activa. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "text",
"head": "Cuidado",
"body": "Un mutex que se bloquea dos veces desde el mismo hilo se bloquea a sí mismo. Usa recursive_mutex solo si es necesario.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Un mutex que se bloquea dos veces desde el mismo hilo se bloquea a sí mismo. Usa recursive_mutex solo si es necesario."
},
{
"t": "end",
"items": [
"Un mutex asegura que solo un hilo a la vez ejecuta una sección crítica.",
"std::mutex m; y std::lock_guard<std::mutex> g(m); bloquea hasta que sale del ámbito.",
"Bloquear siempre en el mismo orden evita el interbloqueo (deadlock)."
],
"d": 7,
"say": "Repasemos. Un mutex asegura que solo un hilo a la vez ejecuta una sección crítica. std::mutex m; y std::lock_guard<std::mutex> g(m); bloquea hasta que sale del ámbito. Con esto ya tienes lo importante de exclusión mutua."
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
"cap": "Un monitor es una clase que encapsula los datos y sus mutex.",
"say": "Vamos con monitores. Un monitor es una clase que encapsula los datos y sus mutex. Los métodos públicos bloquean automáticamente, de forma que el acceso concurrente queda controlado."
},
{
"t": "mapa",
"head": "Monitores",
"items": [
"Un monitor es una clase que encapsula los datos y sus mutex.",
"Los métodos públicos bloquean automáticamente, de forma que el acceso…"
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: un monitor es una clase que encapsula los datos y sus mutex. La segunda: los métodos públicos bloquean automáticamente, de forma que el acceso concurrente queda controlado.",
"_head": "En pocas ideas",
"_items": [
"Un monitor es una clase que encapsula los datos y sus mutex.",
"Los métodos públicos bloquean automáticamente, de forma que el acceso concurrente queda…"
]
},
{
"t": "end",
"items": [
"Un monitor es una clase que encapsula los datos y sus mutex.",
"Los métodos públicos bloquean automáticamente, de forma que el acceso concurrente queda…"
],
"d": 7,
"say": "Repasemos. Un monitor es una clase que encapsula los datos y sus mutex. Los métodos públicos bloquean automáticamente, de forma que el acceso concurrente queda controlado. Con esto ya tienes lo importante de monitores."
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
"cap": "",
"say": "Vamos con método paso a paso · Sincronización: mutex, variables…."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, encuentra los datos compartidos. Todo lo que más de un hilo toque y alguno escriba. Después, mételos en una clase junto con su mutex: un monitor. Los métodos públicos bloquean; nadie de fuera ve el mutex. Luego, escribe la sección crítica lo más corta posible. Nunca hagas dentro trabajo pesado ni entrada/salida. Y por último, si hay que esperar a una condición, usa condition_variable con unique_lock y siempre con predicado."
},
{
"t": "text",
"head": "Cuidado",
"body": "Usar lock y unlock a mano. Un return o una excepción en medio deja el mutex tomado para siempre. wait sin predicado. Los despertares espurios existen y el hilo seguirá como si la condición se cumpliera. Usar…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Usar lock y unlock a mano. Un return o una excepción en medio deja el mutex tomado para siempre. wait sin predicado."
},
{
"t": "end",
"items": [
"Encuentra los datos compartidos. Todo lo que más de un hilo toque y alguno escriba.",
"Mételos en una clase junto con su mutex: un monitor. Los métodos públicos bloquean…",
"Escribe la sección crítica lo más corta posible. Nunca hagas dentro trabajo pesado ni…"
],
"d": 7,
"say": "Repasemos. Encuentra los datos compartidos. Todo lo que más de un hilo toque y alguno escriba. Mételos en una clase junto con su mutex: un monitor. Los métodos públicos bloquean; nadie de fuera ve el mutex. Con esto ya tienes lo importante de método paso a paso · Sincronización: mutex, variables…."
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
"cap": "Objetivo: explicar el ciclo de vida de un proceso, los eventos de planificación, el cambio de contexto y los algoritmos clásicos de planificación.",
"say": "En un minuto, lo esencial de el planificador del sistema operativo. Objetivo: explicar el ciclo de vida de un proceso, los eventos de planificación, el cambio de contexto y los algoritmos clásicos de planificación."
},
{
"t": "img",
"src": "reels-img/t7-1.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, el planificador ( scheduler ) es la parte del sistema operativo que decide qué proceso o hilo se ejecuta a continuación. Se ejecuta periódicamente y cada vez que llega una interrupción o una llamada al sistema. Esta es la pregunta de desarrollo que más se repite en el examen. Después, quien materializa la decisión es el dispatcher : realiza el cambio de contexto, es decir, guarda el estado del proceso que sale (registros, contador de programa, puntero de pila) y carga el del que entra. Luego, toda la información de un proceso vive en su PCB (bloque de control de proceso): identificador, estado, registros guardados, prioridad, memoria asignada, ficheros abiertos. Las colas del planificador son listas enlazadas de PCB. Y por último, los estados de un proceso son: nuevo → preparado (listo, esperando CPU) → en ejecución → terminado, con una rama lateral a bloqueado cuando espera un suceso (una entrada/salida, un mutex, una variable de condición). De bloqueado nunca se pasa directamente a ejecución: se vuelve a preparado."
},
{
"t": "end",
"items": [
"Objetivo: explicar el ciclo de vida de un proceso, los eventos de planificación, el…",
"El planificador ( scheduler ) es la parte del sistema operativo que decide qué proceso…",
"Quien materializa la decisión es el dispatcher : realiza el cambio de contexto , es…"
],
"d": 7,
"say": "Repasemos. Objetivo: explicar el ciclo de vida de un proceso, los eventos de planificación, el cambio de contexto y los algoritmos clásicos de planificación. Con esto ya tienes lo importante de el planificador del sistema operativo."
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
"cap": "Con un solo procesador y varios procesos, el planificador decide a quién le toca la CPU.",
"say": "Vamos con qué mide un planificador. Con un solo procesador y varios procesos, el planificador decide a quién le toca la CPU. La clave de todos los problemas: dibuja el diagrama de Gantt (una línea de tiempo con quién ejecuta en cada instante) y de él salen todos los tiempos."
},
{
"t": "mapa",
"head": "Qué mide un planificador",
"items": [
"Con un solo procesador y varios procesos, el planificador decide a quién le…",
"Para comparar políticas se usan tres tiempos por proceso: retorno (desde que…",
"La clave de todos los problemas: dibuja el diagrama de Gantt (una línea de…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: con un solo procesador y varios procesos, el planificador decide a quién le toca la CPU. La segunda: para comparar políticas se usan tres tiempos por proceso: retorno (desde que llega hasta que acaba), espera (el tiempo que pasa listo sin ejecutarse) y respuesta (desde que llega hasta que empieza a ejecutarse por primera vez): t_{ret}=t_{fin}-t_{lleg}, t_{esp}=t_{ret}-t_{CPU}, t_{resp}=t_{1.ªejec}-t_{lleg}. Y la tercera: la clave de todos los problemas: dibuja el diagrama de Gantt (una línea de tiempo con quién ejecuta en cada instante) y de él salen todos los tiempos.",
"_head": "En pocas ideas",
"_items": [
"Con un solo procesador y varios procesos, el planificador decide a quién le toca la CPU.",
"Para comparar políticas se usan tres tiempos por proceso: retorno (desde que llega hasta que…",
"La clave de todos los problemas: dibuja el diagrama de Gantt (una línea de tiempo con quién…"
]
},
{
"t": "end",
"items": [
"Con un solo procesador y varios procesos, el planificador decide a quién le toca la CPU.",
"Para comparar políticas se usan tres tiempos por proceso: retorno (desde que llega…",
"La clave de todos los problemas: dibuja el diagrama de Gantt (una línea de tiempo con…"
],
"d": 7,
"say": "Repasemos. Con un solo procesador y varios procesos, el planificador decide a quién le toca la CPU. La clave de todos los problemas: dibuja el diagrama de Gantt (una línea de tiempo con quién ejecuta en cada instante) y de él salen todos los tiempos. Con esto ya tienes lo importante de qué mide un planificador."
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
"cap": "FCFS: el primero que llega es el primero que se ejecuta, y termina sin interrupción; sencillo, pero un proceso largo retrasa a todos (efecto convoy).",
"say": "Vamos con FCFS, SJF y Round-Robin en una frase. FCFS: el primero que llega es el primero que se ejecuta, y termina sin interrupción; sencillo, pero un proceso largo retrasa a todos (efecto convoy). SJF : de los listos, ejecuta el más corto; minimiza el tiempo medio de espera, pero los largos pueden no ejecutarse nunca (inanición)."
},
{
"t": "mapa",
"head": "FCFS, SJF y Round-Robin en una…",
"items": [
"FCFS: el primero que llega es el primero que se ejecuta, y termina sin…",
"SJF : de los listos, ejecuta el más corto; minimiza el tiempo medio de espera…",
"Round-Robin con cuanto q: cada proceso ejecuta como mucho q y vuelve al final…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: FCFS: el primero que llega es el primero que se ejecuta, y termina sin interrupción; sencillo, pero un proceso largo retrasa a todos (efecto convoy). La segunda: SJF : de los listos, ejecuta el más corto; minimiza el tiempo medio de espera, pero los largos pueden no ejecutarse nunca (inanición). Y la tercera: round-Robin con cuanto q: cada proceso ejecuta como mucho q y vuelve al final de la cola; da mejor respuesta, con más cambios de contexto.",
"_head": "En pocas ideas",
"_items": [
"FCFS: el primero que llega es el primero que se ejecuta, y termina sin interrupción; sencillo…",
"SJF : de los listos, ejecuta el más corto; minimiza el tiempo medio de espera, pero los largos…",
"Round-Robin con cuanto q: cada proceso ejecuta como mucho q y vuelve al final de la cola; da…"
]
},
{
"t": "end",
"items": [
"FCFS: el primero que llega es el primero que se ejecuta, y termina sin interrupción…",
"SJF : de los listos, ejecuta el más corto; minimiza el tiempo medio de espera, pero los…",
"Round-Robin con cuanto q: cada proceso ejecuta como mucho q y vuelve al final de la…"
],
"d": 7,
"say": "Repasemos. FCFS: el primero que llega es el primero que se ejecuta, y termina sin interrupción; sencillo, pero un proceso largo retrasa a todos (efecto convoy). SJF : de los listos, ejecuta el más corto; minimiza el tiempo medio de espera, pero los largos pueden no ejecutarse nunca (inanición). Con esto ya tienes lo importante de FCFS, SJF y Round-Robin en una frase."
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
"cap": "En un sistema de tiempo real, esa decisión debe garantizar que cada tarea termina a tiempo.",
"say": "Vamos con planificador del sistema operativo. El planificador decide qué hilo se ejecuta en cada momento. En un sistema de tiempo real, esa decisión debe garantizar que cada tarea termina a tiempo."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Expropiativo : un hilo de mayor prioridad puede quitar la CPU al que se ejecuta.",
"No expropiativo : el hilo sigue hasta que cede la CPU voluntariamente."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, expropiativo : un hilo de mayor prioridad puede quitar la CPU al que se ejecuta. Y por último, no expropiativo : el hilo sigue hasta que cede la CPU voluntariamente."
},
{
"t": "text",
"head": "Prioridades y cambio de contexto",
"body": "El cambio de contexto tiene un coste: guardar y restaurar registros.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? El cambio de contexto tiene un coste: guardar y restaurar registros. En tiempo real, ese coste se incluye en el cálculo de los plazos. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"El planificador decide qué hilo se ejecuta en cada momento.",
"Expropiativo : un hilo de mayor prioridad puede quitar la CPU al que se ejecuta.",
"No expropiativo : el hilo sigue hasta que cede la CPU voluntariamente."
],
"d": 7,
"say": "Repasemos. El planificador decide qué hilo se ejecuta en cada momento. Expropiativo : un hilo de mayor prioridad puede quitar la CPU al que se ejecuta. Con esto ya tienes lo importante de planificador del sistema operativo."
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
"cap": "Comparación de los algoritmos: Algoritmo Expulsivo Ventaja Inconveniente FCFS No Simple y justo en el orden Un proceso largo bloquea a todos (efecto…",
"say": "Vamos con fórmulas y conceptos que hay que saber · El planificador del sistema…. Tiempos que se calculan en los problemas: Las medias se calculan sobre todos los procesos. Comparación de los algoritmos: Algoritmo Expulsivo Ventaja Inconveniente FCFS No Simple y justo en el orden Un proceso largo bloquea a todos (efecto convoy) SJF No Tiempo medio de espera mínimo Hay que conocer la duración; inanición de los largos SRTF Sí Mejor aún que SJF Más cambios de contexto; inanición Prioridades Ambas Permite expresar urgencia Inanición de los menos prioritarios (se corrige con aging ) Round-Robin Sí Reparto equitativo, buen tiempo de respuesta Peor tiempo medio de retorno; coste del quantum Estados: nuevo → preparado ⇄ ejecución → terminado, y ejecución → bloqueado → preparado."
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
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "end",
"items": [
"t_{retorno}=t_{fin}-t_{llegada}, t_{espera}=t_{retorno}-t_{CPU}",
"Tiempos que se calculan en los problemas: Las medias se calculan sobre todos los…"
],
"d": 7,
"say": "Repasemos. Tiempos que se calculan en los problemas: Las medias se calculan sobre todos los procesos. Con esto ya tienes lo importante de fórmulas y conceptos que hay que saber · El planificador del sistema…."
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
"cap": "",
"say": "Vamos con método paso a paso · El planificador del sistema…."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, para la pregunta de desarrollo, responde en este orden: qué es el planificador, cuándo se ejecuta, qué es el dispatcher, qué estados tiene un proceso, qué eventos provocan planificación y qué es y cuánto cuesta un cambio de contexto. Es la estructura que busca el enunciado. Después, para un problema de cronograma: dibuja una línea de tiempo, marca las llegadas y ve colocando el proceso que corresponda según el algoritmo. Luego, con Round-Robin, lleva una cola explícita: cuando a un proceso se le acaba el quantum vuelve al final, y los que llegan mientras tanto entran antes que él. Y por último, calcula los tiempos por proceso y después las medias."
},
{
"t": "text",
"head": "Cuidado",
"body": "Confundir el planificador (decide) con el dispatcher (ejecuta el cambio). La pregunta de examen suele pedir los dos. Decir que de bloqueado se pasa a ejecución. Se pasa a preparado y de ahí a ejecución cuando…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Confundir el planificador (decide) con el dispatcher (ejecuta el cambio). La pregunta de examen suele pedir los dos."
},
{
"t": "end",
"items": [
"Para la pregunta de desarrollo, responde en este orden: qué es el planificador, cuándo…",
"Para un problema de cronograma: dibuja una línea de tiempo, marca las llegadas y ve…",
"Con Round-Robin, lleva una cola explícita: cuando a un proceso se le acaba el quantum…"
],
"d": 7,
"say": "Repasemos. Para un problema de cronograma: dibuja una línea de tiempo, marca las llegadas y ve colocando el proceso que corresponda según el algoritmo. Con Round-Robin, lleva una cola explícita: cuando a un proceso se le acaba el quantum vuelve al final, y los que llegan mientras tanto entran antes que él. Con esto ya tienes lo importante de método paso a paso · El planificador del sistema…."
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
"cap": "Objetivo: modelar un sistema de tareas periódicas, asignar prioridades, comprobar si el sistema es planificable y construir un ejecutivo cíclico.",
"say": "En un minuto, lo esencial de planificación en tiempo real: RM, DM, EDF y ejecutivo cíclico. Objetivo: modelar un sistema de tareas periódicas, asignar prioridades, comprobar si el sistema es planificable y construir un ejecutivo cíclico."
},
{
"t": "img",
"src": "reels-img/t8-1.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, un sistema de tiempo real no es un sistema rápido: es un sistema en el que un resultado correcto fuera de plazo es un resultado incorrecto. Si incumplir el plazo es catastrófico se habla de tiempo real estricto ( hard ); si sólo degrada la calidad, laxo ( soft ). Después, una tarea se modela con cuatro números: el periodo T (cada cuánto se activa), el tiempo de cómputo C en el peor caso, el plazo D (cuándo debe haber terminado desde su activación) y la prioridad. Una tarea es periódica si se activa exactamente cada T, y esporádica si T es sólo la separación mínima entre activaciones. Luego, la utilización U=Σ C_{i}/T_{i} es la fracción de CPU que consume el conjunto. Si U>1 no hay nada que hacer: el sistema no es planificable con ningún algoritmo. Y por último, rate Monotonic (RM) asigna prioridades fijas por periodo : a menor periodo, mayor prioridad. Es óptimo entre los algoritmos de prioridad fija cuando D_{i}=T_{i}."
},
{
"t": "end",
"items": [
"Objetivo: modelar un sistema de tareas periódicas, asignar prioridades, comprobar si el…",
"Un sistema de tiempo real no es un sistema rápido: es un sistema en el que un resultado…",
"Una tarea se modela con cuatro números: el periodo T (cada cuánto se activa), el tiempo…"
],
"d": 7,
"say": "Repasemos. Objetivo: modelar un sistema de tareas periódicas, asignar prioridades, comprobar si el sistema es planificable y construir un ejecutivo cíclico. La utilización U=Σ C_{i}/T_{i} es la fracción de CPU que consume el conjunto. Si U>1 no hay nada que hacer: el sistema no es planificable con ningún algoritmo. Con esto ya tienes lo importante de planificación en tiempo real: RM, DM, EDF y ejecutivo cíclico."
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
"cap": "Una tarea periódica τ_{i} tiene un coste C_{i} (tiempo de CPU) y un periodo T_{i}.",
"say": "Vamos con utilización y las dos cotas. Una tarea periódica τ_{i} tiene un coste C_{i} (tiempo de CPU) y un periodo T_{i}. La fracción de CPU que usa es C_{i}/T_{i}; la suma es la utilización U=Σ C_{i}/T_{i}."
},
{
"t": "mapa",
"head": "Utilización y las dos cotas",
"items": [
"Una tarea periódica τ_{i} tiene un coste C_{i} (tiempo de CPU) y un periodo…",
"La fracción de CPU que usa es C_{i}/T_{i}; la suma es la utilización U=Σ…",
"Si U>1 es imposible planificar nada."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: una tarea periódica τ_{i} tiene un coste C_{i} (tiempo de CPU) y un periodo T_{i}. La segunda: la fracción de CPU que usa es C_{i}/T_{i}; la suma es la utilización U=Σ C_{i}/T_{i}. Y la tercera: si U>1 es imposible planificar nada.",
"_head": "En pocas ideas",
"_items": [
"Una tarea periódica τ_{i} tiene un coste C_{i} (tiempo de CPU) y un periodo T_{i}.",
"La fracción de CPU que usa es C_{i}/T_{i}; la suma es la utilización U=Σ C_{i}/T_{i}.",
"Si U>1 es imposible planificar nada."
]
},
{
"t": "end",
"items": [
"Una tarea periódica τ_{i} tiene un coste C_{i} (tiempo de CPU) y un periodo T_{i}.",
"La fracción de CPU que usa es C_{i}/T_{i}; la suma es la utilización U=Σ C_{i}/T_{i}.",
"Si U>1 es imposible planificar nada."
],
"d": 7,
"say": "Repasemos. Una tarea periódica τ_{i} tiene un coste C_{i} (tiempo de CPU) y un periodo T_{i}. La fracción de CPU que usa es C_{i}/T_{i}; la suma es la utilización U=Σ C_{i}/T_{i}. Con esto ya tienes lo importante de utilización y las dos cotas."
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
"cap": "Un ejecutivo cíclico repite una tabla fija de ejecución.",
"say": "Vamos con ejecutivo cíclico: hiperperiodo y marco. Un ejecutivo cíclico repite una tabla fija de ejecución. Se diseña así: el hiperperiodo H=mcm(T_{i}) es lo que tarda en repetirse todo; el marco f debe dividir a todos los periodos (f| T_{i}) y ser al menos el mayor coste (f≥máx C_{i}, así cabe cualquier tarea entera); hay H/f marcos por hiperperiodo."
},
{
"t": "mapa",
"head": "Ejecutivo cíclico: hiperperiodo…",
"items": [
"Un ejecutivo cíclico repite una tabla fija de ejecución.",
"Se diseña así: el hiperperiodo H=mcm(T_{i}) es lo que tarda en repetirse todo…",
"Una elección cómoda es f=mcd(T_{i}) si cumple f≥máx C_{i}."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: un ejecutivo cíclico repite una tabla fija de ejecución. La segunda: se diseña así: el hiperperiodo H=mcm(T_{i}) es lo que tarda en repetirse todo; el marco f debe dividir a todos los periodos (f| T_{i}) y ser al menos el mayor coste (f≥máx C_{i}, así cabe cualquier tarea entera); hay H/f marcos por hiperperiodo. Y la tercera: una elección cómoda es f=mcd(T_{i}) si cumple f≥máx C_{i}.",
"_head": "En pocas ideas",
"_items": [
"Un ejecutivo cíclico repite una tabla fija de ejecución.",
"Se diseña así: el hiperperiodo H=mcm(T_{i}) es lo que tarda en repetirse todo; el marco f debe…",
"Una elección cómoda es f=mcd(T_{i}) si cumple f≥máx C_{i}."
]
},
{
"t": "end",
"items": [
"Un ejecutivo cíclico repite una tabla fija de ejecución.",
"Se diseña así: el hiperperiodo H=mcm(T_{i}) es lo que tarda en repetirse todo; el marco…",
"Una elección cómoda es f=mcd(T_{i}) si cumple f≥máx C_{i}."
],
"d": 7,
"say": "Repasemos. Un ejecutivo cíclico repite una tabla fija de ejecución. Una elección cómoda es f=mcd(T_{i}) si cumple f≥máx C_{i}. Con esto ya tienes lo importante de ejecutivo cíclico: hiperperiodo y marco."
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
"cap": "Su utilización es U=C/T.",
"say": "Vamos con tareas periódicas. Una tarea periódica se repite con un periodo T, tiene un tiempo de cómputo C y un plazo D. Su utilización es U=C/T."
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
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. Dice que U≤ n(2^{1/n}-1) (cota suficiente). No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "text",
"head": "Rate Monotonic (RM)",
"body": "Asigna más prioridad a la tarea con periodo más corto.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Asigna más prioridad a la tarea con periodo más corto. Es óptima entre las prioridades fijas: si RM no puede planificar un conjunto, ningún otro método de prioridad fija lo hace. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"U≤ n(2^{1/n}-1) (cota suficiente)",
"Una tarea periódica se repite con un periodo T, tiene un tiempo de cómputo C y un plazo…"
],
"d": 7,
"say": "Repasemos. Una tarea periódica se repite con un periodo T, tiene un tiempo de cómputo C y un plazo D. Con esto ya tienes lo importante de tareas periódicas."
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
"cap": "Asigna la prioridad según el plazo más próximo, de forma dinámica.",
"say": "Vamos con earliest Deadline First (EDF). Asigna la prioridad según el plazo más próximo, de forma dinámica. Si la utilización es menor o igual que 1, EDF planifica el conjunto."
},
{
"t": "mapa",
"head": "Earliest Deadline First (EDF)",
"items": [
"Asigna la prioridad según el plazo más próximo, de forma dinámica.",
"Si la utilización es menor o igual que 1, EDF planifica el conjunto.",
"Su inconveniente es la complejidad y el comportamiento tras una sobrecarga."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: asigna la prioridad según el plazo más próximo, de forma dinámica. La segunda: si la utilización es menor o igual que 1, EDF planifica el conjunto. Y la tercera: su inconveniente es la complejidad y el comportamiento tras una sobrecarga.",
"_head": "En pocas ideas",
"_items": [
"Asigna la prioridad según el plazo más próximo, de forma dinámica.",
"Si la utilización es menor o igual que 1, EDF planifica el conjunto.",
"Su inconveniente es la complejidad y el comportamiento tras una sobrecarga."
]
},
{
"t": "text",
"head": "Cuidado",
"body": "EDF ofrece la mejor utilización, pero en sobrecarga puede fallar muchos plazos a la vez. RM degrada de forma más predecible.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. EDF ofrece la mejor utilización, pero en sobrecarga puede fallar muchos plazos a la vez. RM degrada de forma más predecible."
},
{
"t": "end",
"items": [
"Asigna la prioridad según el plazo más próximo, de forma dinámica.",
"Si la utilización es menor o igual que 1, EDF planifica el conjunto.",
"Su inconveniente es la complejidad y el comportamiento tras una sobrecarga."
],
"d": 7,
"say": "Repasemos. Asigna la prioridad según el plazo más próximo, de forma dinámica. Si la utilización es menor o igual que 1, EDF planifica el conjunto. Con esto ya tienes lo importante de earliest Deadline First (EDF)."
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
"cap": "Un ejecutivo cíclico reparte las tareas en un plan fijo sobre un ciclo menor, repetido.",
"say": "Vamos con ejecutivo cíclico. Un ejecutivo cíclico reparte las tareas en un plan fijo sobre un ciclo menor, repetido. Es sencillo y predecible, pero poco flexible frente a cambios."
},
{
"t": "mapa",
"head": "Ejecutivo cíclico",
"items": [
"Un ejecutivo cíclico reparte las tareas en un plan fijo sobre un ciclo menor…",
"Es sencillo y predecible, pero poco flexible frente a cambios."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: un ejecutivo cíclico reparte las tareas en un plan fijo sobre un ciclo menor, repetido. La segunda: es sencillo y predecible, pero poco flexible frente a cambios.",
"_head": "En pocas ideas",
"_items": [
"Un ejecutivo cíclico reparte las tareas en un plan fijo sobre un ciclo menor, repetido.",
"Es sencillo y predecible, pero poco flexible frente a cambios."
]
},
{
"t": "end",
"items": [
"Un ejecutivo cíclico reparte las tareas en un plan fijo sobre un ciclo menor, repetido.",
"Es sencillo y predecible, pero poco flexible frente a cambios."
],
"d": 7,
"say": "Repasemos. Un ejecutivo cíclico reparte las tareas en un plan fijo sobre un ciclo menor, repetido. Es sencillo y predecible, pero poco flexible frente a cambios. Con esto ya tienes lo importante de ejecutivo cíclico."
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
"cap": "Condición necesaria : U≤1.",
"say": "Vamos con fórmulas y conceptos que hay que saber · Planificación en tiempo real: RM…. Utilización: U=Σ_{i=1}^{n}(C_{i})/(T_{i}). Condición necesaria : U≤1."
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
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. Dice que U≤ n(2^{1/n}-1). No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "end",
"items": [
"U≤ n(2^{1/n}-1)",
"Utilización: U=Σ_{i=1}^{n}(C_{i})/(T_{i})."
],
"d": 7,
"say": "Repasemos. Utilización: U=Σ_{i=1}^{n}(C_{i})/(T_{i}). Con esto ya tienes lo importante de fórmulas y conceptos que hay que saber · Planificación en tiempo real: RM…."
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
"cap": "",
"say": "Vamos con método paso a paso · Planificación en tiempo real: RM…."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, calcula U. Si U>1, el sistema no es planificable y has terminado. Después, asigna prioridades según el método que pida el enunciado: RM por periodo, DM por plazo. Luego, aplica la cota de Liu-Layland si es RM con D=T. Si se cumple, está garantizado; si no, no concluyas que falla : pasa al análisis de tiempos de respuesta. Y por último, para EDF con D=T, basta comparar U con 1."
},
{
"t": "text",
"head": "Cuidado",
"body": "Concluir que un sistema no es planificable porque no cumple la cota de Liu-Layland. Es una condición suficiente , no necesaria: con U=0,9 y periodos armónicos el sistema puede ir perfectamente. Usar RM cuando…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Concluir que un sistema no es planificable porque no cumple la cota de Liu-Layland. Es una condición suficiente, no necesaria: con U=0,9 y periodos armónicos el sistema puede ir perfectamente."
},
{
"t": "end",
"items": [
"Calcula U. Si U>1, el sistema no es planificable y has terminado.",
"Asigna prioridades según el método que pida el enunciado: RM por periodo, DM por plazo.",
"Aplica la cota de Liu-Layland si es RM con D=T. Si se cumple, está garantizado; si no…"
],
"d": 7,
"say": "Repasemos. Calcula U. Si U>1, el sistema no es planificable y has terminado. Asigna prioridades según el método que pida el enunciado: RM por periodo, DM por plazo. Con esto ya tienes lo importante de método paso a paso · Planificación en tiempo real: RM…."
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
"cap": "Objetivo: calcular el tiempo de respuesta en el peor caso de cada tarea, incluir el bloqueo por recursos compartidos y aplicar el protocolo del techo…",
"say": "En un minuto, lo esencial de tiempos de respuesta, bloqueo y techo de prioridad. Objetivo: calcular el tiempo de respuesta en el peor caso de cada tarea, incluir el bloqueo por recursos compartidos y aplicar el protocolo del techo de prioridad."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, la cota de utilización dice sí o no, pero no cuánto margen hay. El análisis de tiempos de respuesta calcula, para cada tarea, cuánto tarda en el peor caso desde que se activa hasta que termina, y lo compara con su plazo. Es exacto y es lo que piden los exámenes. Después, el tiempo de respuesta de una tarea tiene tres sumandos: su propio cómputo C_{i}, la interferencia de todas las tareas más prioritarias que se activen mientras ella está pendiente, y el bloqueo B_{i} causado por tareas menos prioritarias que tienen tomado un recurso que ella necesita. Luego, el bloqueo es contraintuitivo: una tarea de alta prioridad puede quedarse esperando a una de baja prioridad porque ésta tiene cogido un mutex. A eso se le llama inversión de prioridad. Y por último, sin protocolo, la inversión puede ser ilimitada : mientras la tarea de baja prioridad tiene el recurso, tareas intermedias la expulsan y alargan indefinidamente la espera de la tarea alta. Es lo que le pasó al Mars Pathfinder en 1997, y se arregló activando el protocolo de herencia de prioridad."
},
{
"t": "end",
"items": [
"Objetivo: calcular el tiempo de respuesta en el peor caso de cada tarea, incluir el…",
"La cota de utilización dice sí o no, pero no cuánto margen hay. El análisis de tiempos…",
"El tiempo de respuesta de una tarea tiene tres sumandos: su propio cómputo C_{i}, la…"
],
"d": 7,
"say": "Repasemos. Objetivo: calcular el tiempo de respuesta en el peor caso de cada tarea, incluir el bloqueo por recursos compartidos y aplicar el protocolo del techo de prioridad. El bloqueo es contraintuitivo: una tarea de alta prioridad puede quedarse esperando a una de baja prioridad porque ésta tiene cogido un mutex. A eso se le llama inversión de prioridad. Con esto ya tienes lo importante de tiempos de respuesta, bloqueo y techo de prioridad."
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
"cap": "La utilización da una idea, pero para estar seguro se calcula el tiempo de respuesta en el peor caso R_{i}: lo que tarda la tarea i desde que se…",
"say": "Vamos con tiempo de respuesta en el peor caso. La utilización da una idea, pero para estar seguro se calcula el tiempo de respuesta en el peor caso R_{i}: lo que tarda la tarea i desde que se activa hasta que acaba, cuando todas las de mayor prioridad se activan a la vez que ella (instante crítico). La tarea tarda su propio C_{i}, más el bloqueo B_{i} (si lo hay), más lo que le «roban» las de mayor prioridad hp(i): cada tarea j más prioritaria llega ⌈ R_{i}/T_{j}⌉ veces durante R_{i} y gasta C_{j} cada vez."
},
{
"t": "mapa",
"head": "Tiempo de respuesta en el peor…",
"items": [
"La utilización da una idea, pero para estar seguro se calcula el tiempo de…",
"La tarea tarda su propio C_{i}, más el bloqueo B_{i} (si lo hay), más lo que le…",
"Como R_{i} aparece en los dos lados, se resuelve iterando ."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: la utilización da una idea, pero para estar seguro se calcula el tiempo de respuesta en el peor caso R_{i}: lo que tarda la tarea i desde que se activa hasta que acaba, cuando todas las de mayor prioridad se activan a la vez que ella (instante crítico). La segunda: la tarea tarda su propio C_{i}, más el bloqueo B_{i} (si lo hay), más lo que le «roban» las de mayor prioridad hp(i): cada tarea j más prioritaria llega ⌈ R_{i}/T_{j}⌉ veces durante R_{i} y gasta C_{j} cada vez. Y la tercera: como R_{i} aparece en los dos lados, se resuelve iterando.",
"_head": "En pocas ideas",
"_items": [
"La utilización da una idea, pero para estar seguro se calcula el tiempo de respuesta en el…",
"La tarea tarda su propio C_{i}, más el bloqueo B_{i} (si lo hay), más lo que le «roban» las de…",
"Como R_{i} aparece en los dos lados, se resuelve iterando ."
]
},
{
"t": "end",
"items": [
"La utilización da una idea, pero para estar seguro se calcula el tiempo de respuesta en…",
"La tarea tarda su propio C_{i}, más el bloqueo B_{i} (si lo hay), más lo que le «roban»…",
"Como R_{i} aparece en los dos lados, se resuelve iterando ."
],
"d": 7,
"say": "Repasemos. Como R_{i} aparece en los dos lados, se resuelve iterando. La tarea cumple si R_{i}≤ D_{i}. Con esto ya tienes lo importante de tiempo de respuesta en el peor caso."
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
"cap": "Se empieza con R^{(0)}=C_{i}+B_{i}, se calcula R^{(k+1)}=C_{i}+B_{i}+Σ_{j}⌈ R^{(k)}/T_{j}⌉ C_{j} y se repite hasta que dos valores seguidos coincidan…",
"say": "Vamos con cómo iterar y qué es el bloqueo. Se empieza con R^{(0)}=C_{i}+B_{i}, se calcula R^{(k+1)}=C_{i}+B_{i}+Σ_{j}⌈ R^{(k)}/T_{j}⌉ C_{j} y se repite hasta que dos valores seguidos coincidan (convergió: ése es R_{i}) o se pase de D_{i} (no cumple). El bloqueo aparece cuando una tarea poco prioritaria tiene un recurso compartido que necesita una más prioritaria (inversión de prioridad)."
},
{
"t": "mapa",
"head": "Cómo iterar y qué es el bloqueo",
"items": [
"Se empieza con R^{(0)}=C_{i}+B_{i}, se calcula R^{(k+1)}=C_{i}+B_{i}+Σ_{j}⌈…",
"El bloqueo aparece cuando una tarea poco prioritaria tiene un recurso…",
"Con el protocolo de techo inmediato (ICPP), el techo de un recurso es la mayor…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: se empieza con R^{(0)}=C_{i}+B_{i}, se calcula R^{(k+1)}=C_{i}+B_{i}+Σ_{j}⌈ R^{(k)}/T_{j}⌉ C_{j} y se repite hasta que dos valores seguidos coincidan (convergió: ése es R_{i}) o se pase de D_{i} (no cumple). La segunda: el bloqueo aparece cuando una tarea poco prioritaria tiene un recurso compartido que necesita una más prioritaria (inversión de prioridad). Y la tercera: con el protocolo de techo inmediato (ICPP), el techo de un recurso es la mayor prioridad de las tareas que lo usan, y el bloqueo máximo B_{i} es la mayor sección crítica de una tarea de prioridad menor que i sobre un recurso cuyo techo es ≥ la prioridad de i.",
"_head": "En pocas ideas",
"_items": [
"Se empieza con R^{(0)}=C_{i}+B_{i}, se calcula R^{(k+1)}=C_{i}+B_{i}+Σ_{j}⌈ R^{(k)}/T_{j}⌉…",
"El bloqueo aparece cuando una tarea poco prioritaria tiene un recurso compartido que necesita…",
"Con el protocolo de techo inmediato (ICPP), el techo de un recurso es la mayor prioridad de…"
]
},
{
"t": "end",
"items": [
"Se empieza con R^{(0)}=C_{i}+B_{i}, se calcula R^{(k+1)}=C_{i}+B_{i}+Σ_{j}⌈…",
"El bloqueo aparece cuando una tarea poco prioritaria tiene un recurso compartido que…",
"Con el protocolo de techo inmediato (ICPP), el techo de un recurso es la mayor…"
],
"d": 7,
"say": "Repasemos. El bloqueo aparece cuando una tarea poco prioritaria tiene un recurso compartido que necesita una más prioritaria (inversión de prioridad). Bloquea una sola vez, como máximo. Con esto ya tienes lo importante de cómo iterar y qué es el bloqueo."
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
"cap": "B_{i} es el bloqueo por recursos y hp(i) el conjunto de tareas de mayor prioridad.",
"say": "Vamos con tiempo de respuesta. El tiempo de respuesta de una tarea es el tiempo desde que se activa hasta que termina, incluyendo interferencias de otras tareas y bloqueos. B_{i} es el bloqueo por recursos y hp(i) el conjunto de tareas de mayor prioridad."
},
{
"t": "img",
"src": "reels-img/t9-4.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Sube el paso: cada iteración reemplaza R en la ecuación hasta converger.",
"say": "Mira esta figura del tema. Sube el paso: cada iteración reemplaza R en la ecuación hasta converger."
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
"cap": "La ecuación se resuelve de forma iterativa hasta converger.",
"say": "Ahora, la fórmula que tienes que dominar. La ecuación se resuelve de forma iterativa hasta converger. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "text",
"head": "Protocolo de techo de prioridad",
"body": "Un recurso compartido recibe una prioridad igual a la mayor de las tareas que lo usan.",
"d": 8,
"cap": "La demostración completa está en el tema.",
"say": "¿Y de dónde sale esto? Un recurso compartido recibe una prioridad igual a la mayor de las tareas que lo usan. Al tomarlo, la tarea sube a ese nivel. Si quieres la demostración completa, la tienes en el tema."
},
{
"t": "end",
"items": [
"R_{i}=C_{i}+B_{i}+Σ_{j∈ hp(i)}⌈(R_{i})/(T_{j})⌉ C_{j}",
"El tiempo de respuesta de una tarea es el tiempo desde que se activa hasta que termina…",
"La ecuación se resuelve de forma iterativa hasta converger."
],
"d": 7,
"say": "Repasemos. El tiempo de respuesta de una tarea es el tiempo desde que se activa hasta que termina, incluyendo interferencias de otras tareas y bloqueos. B_{i} es el bloqueo por recursos y hp(i) el conjunto de tareas de mayor prioridad. Con esto ya tienes lo importante de tiempo de respuesta."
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
"cap": "El tiempo de bloqueo B_{i} se acota con el protocolo elegido.",
"say": "Vamos con bloqueo. El tiempo de bloqueo B_{i} se acota con el protocolo elegido. Sin protocolo, el bloqueo puede ser ilimitado, y eso invalida cualquier análisis de plazos."
},
{
"t": "mapa",
"head": "Bloqueo",
"items": [
"El tiempo de bloqueo B_{i} se acota con el protocolo elegido.",
"Sin protocolo, el bloqueo puede ser ilimitado, y eso invalida cualquier…"
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: el tiempo de bloqueo B_{i} se acota con el protocolo elegido. La segunda: sin protocolo, el bloqueo puede ser ilimitado, y eso invalida cualquier análisis de plazos.",
"_head": "En pocas ideas",
"_items": [
"El tiempo de bloqueo B_{i} se acota con el protocolo elegido.",
"Sin protocolo, el bloqueo puede ser ilimitado, y eso invalida cualquier análisis de plazos."
]
},
{
"t": "end",
"items": [
"El tiempo de bloqueo B_{i} se acota con el protocolo elegido.",
"Sin protocolo, el bloqueo puede ser ilimitado, y eso invalida cualquier análisis de…"
],
"d": 7,
"say": "Repasemos. El tiempo de bloqueo B_{i} se acota con el protocolo elegido. Sin protocolo, el bloqueo puede ser ilimitado, y eso invalida cualquier análisis de plazos. Con esto ya tienes lo importante de bloqueo."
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
"cap": "Se resuelve iterando: hasta que R^{(k+1)}=R^{(k)} (converge: el sistema cumple si además R_{i}≤ D_{i}) o hasta que R^{(k+1)}>D_{i} (no cumple).",
"say": "Vamos con fórmulas y conceptos que hay que saber · Tiempos de respuesta, bloqueo y…. Tiempo de respuesta en el peor caso (ecuación de Joseph y Pandya con bloqueo): donde hp(i) es el conjunto de tareas de mayor prioridad que i. Se resuelve iterando: hasta que R^{(k+1)}=R^{(k)} (converge: el sistema cumple si además R_{i}≤ D_{i}) o hasta que R^{(k+1)}>D_{i} (no cumple)."
},
{
"t": "img",
"src": "reels-img/t9-6.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen."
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
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. Dice que R_{i}=C_{i}+B_{i}+Σ_{j∈ hp(i)}⌈(R_{i})/(T_{j})⌉ C_{j}. No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "tex",
"label": "Y también",
"tex": [
"B_i=\\max\\Big\\{\\,c_{j,O}\\ :\\ \\text{prioridad}(j)<\\text{prioridad}(i)\\ \\wedge\\ \\text{techo}(O)\\ge\\text{prioridad}(i)\\,\\Big\\}"
],
"alt": "B_{i}=máx{c_{j,O} : prioridad(j)<prioridad(i) wedge…",
"d": 7,
"cap": "Estas suelen aparecer en el mismo tipo de ejercicio.",
"say": "Junto a ella suelen aparecer estas otras."
},
{
"t": "end",
"items": [
"R_{i}=C_{i}+B_{i}+Σ_{j∈ hp(i)}⌈(R_{i})/(T_{j})⌉ C_{j}",
"Tiempo de respuesta en el peor caso (ecuación de Joseph y Pandya con bloqueo): donde…"
],
"d": 7,
"say": "Repasemos. Tiempo de respuesta en el peor caso (ecuación de Joseph y Pandya con bloqueo): donde hp(i) es el conjunto de tareas de mayor prioridad que i. Con esto ya tienes lo importante de fórmulas y conceptos que hay que saber · Tiempos de respuesta, bloqueo y…."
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
"cap": "",
"say": "Vamos con método paso a paso · Tiempos de respuesta, bloqueo y…."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, ordena las tareas por prioridad según el método del enunciado: DM es por plazo creciente. Después, calcula el techo de cada recurso: la prioridad más alta de las tareas que lo usan. Luego, calcula B_{i} de cada tarea: mira las secciones críticas de las tareas menos prioritarias sobre recursos con techo ≥ prioridad de i, y quédate con la mayor. La última tarea siempre tiene B=0. Y por último, itera la ecuación tarea por tarea, de la más prioritaria a la menos. Para la primera no hay interferencia: R_{1}=C_{1}+B_{1}."
},
{
"t": "text",
"head": "Cuidado",
"body": "Incluir en la interferencia a tareas de menor prioridad. En la suma sólo entran las de mayor prioridad. Calcular el bloqueo mirando tareas de mayor prioridad. El bloqueo viene siempre de las de menor…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Incluir en la interferencia a tareas de menor prioridad. En la suma sólo entran las de mayor prioridad."
},
{
"t": "end",
"items": [
"Ordena las tareas por prioridad según el método del enunciado: DM es por plazo…",
"Calcula el techo de cada recurso: la prioridad más alta de las tareas que lo usan.",
"Calcula B_{i} de cada tarea: mira las secciones críticas de las tareas menos…"
],
"d": 7,
"say": "Repasemos. Ordena las tareas por prioridad según el método del enunciado: DM es por plazo creciente. Calcula el techo de cada recurso: la prioridad más alta de las tareas que lo usan. Con esto ya tienes lo importante de método paso a paso · Tiempos de respuesta, bloqueo y…."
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
"cap": "El tiempo de respuesta en el peor caso se calcula por iteración: se parte de C + B y se suman las interferencias de las tareas más prioritarias hasta…",
"say": "Vamos con tiempo de respuesta de τ_B, paso a paso. El tiempo de respuesta en el peor caso se calcula por iteración: se parte de C + B y se suman las interferencias de las tareas más prioritarias hasta que el valor no cambie. La figura dibuja el peor caso como una línea de tiempo."
},
{
"t": "mapa",
"head": "Tiempo de respuesta de τ_B…",
"items": [
"El tiempo de respuesta en el peor caso se calcula por iteración: se parte de C…",
"La figura dibuja el peor caso como una línea de tiempo."
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: el tiempo de respuesta en el peor caso se calcula por iteración: se parte de C + B y se suman las interferencias de las tareas más prioritarias hasta que el valor no cambie. La segunda: la figura dibuja el peor caso como una línea de tiempo.",
"_head": "En pocas ideas",
"_items": [
"El tiempo de respuesta en el peor caso se calcula por iteración: se parte de C + B y se suman…",
"La figura dibuja el peor caso como una línea de tiempo."
]
},
{
"t": "text",
"head": "Cuidado",
"body": "Usar división exacta R/T en lugar de ⌈R/T⌉: una activación parcial de τ_A también interfiere y hay que contarla como completa. Parar en la primera iteración que parece razonable. Hay que repetir hasta que el…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Usar división exacta R/T en lugar de ⌈R/T⌉: una activación parcial de τ_A también interfiere y hay que contarla como completa. Parar en la primera iteración que parece razonable."
},
{
"t": "end",
"items": [
"El tiempo de respuesta en el peor caso se calcula por iteración: se parte de C + B y se…",
"La figura dibuja el peor caso como una línea de tiempo."
],
"d": 7,
"say": "Repasemos. El tiempo de respuesta en el peor caso se calcula por iteración: se parte de C + B y se suman las interferencias de las tareas más prioritarias hasta que el valor no cambie. La figura dibuja el peor caso como una línea de tiempo. Con esto ya tienes lo importante de tiempo de respuesta de τ_B, paso a paso."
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
"cap": "El análisis de tiempos de respuesta se resuelve iterando una ecuación hasta que el valor no cambia; aquí un conjunto de tres tareas con RM.",
"say": "Vamos con tiempo de respuesta iterando: R = C + Σ⌈R/T⌉C. El análisis de tiempos de respuesta se resuelve iterando una ecuación hasta que el valor no cambia; aquí un conjunto de tres tareas con RM. Vídeos para aprender y practicar."
},
{
"t": "mapa",
"head": "Tiempo de respuesta iterando: R…",
"items": [
"El análisis de tiempos de respuesta se resuelve iterando una ecuación hasta que…",
"Vídeos para aprender y practicar",
"Vídeos de YouTube de distintos canales que explican el mismo tema o resuelven…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: el análisis de tiempos de respuesta se resuelve iterando una ecuación hasta que el valor no cambia; aquí un conjunto de tres tareas con RM. La segunda: vídeos para aprender y practicar. Y la tercera: vídeos de YouTube de distintos canales que explican el mismo tema o resuelven ejercicios parecidos paso a paso.",
"_head": "En pocas ideas",
"_items": [
"El análisis de tiempos de respuesta se resuelve iterando una ecuación hasta que el valor no…",
"Vídeos para aprender y practicar",
"Vídeos de YouTube de distintos canales que explican el mismo tema o resuelven ejercicios…"
]
},
{
"t": "end",
"items": [
"El análisis de tiempos de respuesta se resuelve iterando una ecuación hasta que el…",
"Vídeos para aprender y practicar",
"Vídeos de YouTube de distintos canales que explican el mismo tema o resuelven…"
],
"d": 7,
"say": "Repasemos. El análisis de tiempos de respuesta se resuelve iterando una ecuación hasta que el valor no cambia; aquí un conjunto de tres tareas con RM. Vídeos para aprender y practicar. Con esto ya tienes lo importante de tiempo de respuesta iterando: R = C + Σ⌈R/T⌉C."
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
"cap": "Objetivo: implementar un controlador difuso de Sugeno y un clasificador por vecinos más próximos, que son los dos algoritmos propios de la asignatura.",
"say": "En un minuto, lo esencial de lógica difusa y kNN. Objetivo: implementar un controlador difuso de Sugeno y un clasificador por vecinos más próximos, que son los dos algoritmos propios de la asignatura."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, la lógica difusa (Zadeh, 1965) sustituye la pertenencia binaria por un grado de pertenencia entre 0 y 1. Una temperatura de 24 ºC puede ser «templada» con grado 0,7 y «caliente» con grado 0,3 a la vez. Sirve para expresar control en forma de reglas del lenguaje natural, sin necesitar un modelo matemático de la planta. Después, un sistema difuso tiene tres etapas: fuzzificación (convertir la entrada numérica en grados de pertenencia a los conjuntos), inferencia (evaluar las reglas) y defuzzificación (volver a un número, el valor crisp ). Luego, las funciones de pertenencia más usadas son triangulares y trapezoidales, porque se calculan con cuatro restas y una división. También se usan gaussianas y sigmoides. Y por último, en el modelo de Mamdani la salida de cada regla es también un conjunto difuso, y hay que defuzzificar agregando conjuntos (por centro de gravedad). En el modelo de Sugeno, que es el que se usa en la asignatura, la salida de cada regla es una función de las entradas, normalmente una constante, y la defuzzificación es una simple media ponderada. Por eso Sugeno es mucho más barato y es el habitual en controladores empotrados."
},
{
"t": "end",
"items": [
"Objetivo: implementar un controlador difuso de Sugeno y un clasificador por vecinos más…",
"La lógica difusa (Zadeh, 1965) sustituye la pertenencia binaria por un grado de…",
"Un sistema difuso tiene tres etapas: fuzzificación (convertir la entrada numérica en…"
],
"d": 7,
"say": "Repasemos. Objetivo: implementar un controlador difuso de Sugeno y un clasificador por vecinos más próximos, que son los dos algoritmos propios de la asignatura. Las funciones de pertenencia más usadas son triangulares y trapezoidales, porque se calculan con cuatro restas y una división. También se usan gaussianas y sigmoides. Con esto ya tienes lo importante de lógica difusa y kNN."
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
"cap": "En lógica clásica, la temperatura es «alta» o no lo es.",
"say": "Vamos con lógica difusa: pertenencia parcial. En lógica clásica, la temperatura es «alta» o no lo es. En lógica difusa hay grados: 22 °C puede ser «tibia» con grado 0,6 y «caliente» con grado 0,1."
},
{
"t": "mapa",
"head": "Lógica difusa: pertenencia…",
"items": [
"En lógica clásica, la temperatura es «alta» o no lo es.",
"En lógica difusa hay grados: 22 °C puede ser «tibia» con grado 0,6 y «caliente»…",
"Ese grado entre 0 y 1 es la función de pertenencia μ, que suele ser un…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: en lógica clásica, la temperatura es «alta» o no lo es. La segunda: en lógica difusa hay grados: 22 °C puede ser «tibia» con grado 0,6 y «caliente» con grado 0,1. Y la tercera: ese grado entre 0 y 1 es la función de pertenencia μ, que suele ser un triángulo (μ_{triangle}(x;a,b,c): sube de a a b y baja de b a c) o un trapecio.",
"_head": "En pocas ideas",
"_items": [
"En lógica clásica, la temperatura es «alta» o no lo es.",
"En lógica difusa hay grados: 22 °C puede ser «tibia» con grado 0,6 y «caliente» con grado 0,1.",
"Ese grado entre 0 y 1 es la función de pertenencia μ, que suele ser un triángulo…"
]
},
{
"t": "end",
"items": [
"En lógica clásica, la temperatura es «alta» o no lo es.",
"En lógica difusa hay grados: 22 °C puede ser «tibia» con grado 0,6 y «caliente» con…",
"Ese grado entre 0 y 1 es la función de pertenencia μ, que suele ser un triángulo…"
],
"d": 7,
"say": "Repasemos. En lógica clásica, la temperatura es «alta» o no lo es. En lógica difusa hay grados: 22 °C puede ser «tibia» con grado 0,6 y «caliente» con grado 0,1. Con esto ya tienes lo importante de lógica difusa: pertenencia parcial."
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
"cap": "Para obtener una salida numérica se combinan las reglas con la media ponderada de Sugeno : z^{*}=(Σ w_{i}z_{i})/(Σ w_{i}), con z_{i} la salida de…",
"say": "Vamos con sugeno y kNN. Para obtener una salida numérica se combinan las reglas con la media ponderada de Sugeno : z^{*}=(Σ w_{i}z_{i})/(Σ w_{i}), con z_{i} la salida de cada regla y w_{i} su grado de activación. Fuera de la lógica difusa, el clasificador kNN (k vecinos más cercanos) decide la clase de un punto nuevo mirando las clases de sus k puntos más próximos y eligiendo la más frecuente; la cercanía se mide con la distancia euclídea d=√(Σ_{j}(x_{j}-y_{j})^{2})."
},
{
"t": "mapa",
"head": "Sugeno y kNN",
"items": [
"Para obtener una salida numérica se combinan las reglas con la media ponderada…",
"Fuera de la lógica difusa, el clasificador kNN (k vecinos más cercanos) decide…",
"No hay «entrenamiento»: basta guardar los datos, y el coste está en calcular…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "La primera idea es esta: para obtener una salida numérica se combinan las reglas con la media ponderada de Sugeno : z^{*}=(Σ w_{i}z_{i})/(Σ w_{i}), con z_{i} la salida de cada regla y w_{i} su grado de activación. La segunda: fuera de la lógica difusa, el clasificador kNN (k vecinos más cercanos) decide la clase de un punto nuevo mirando las clases de sus k puntos más próximos y eligiendo la más frecuente; la cercanía se mide con la distancia euclídea d=√(Σ_{j}(x_{j}-y_{j})^{2}). Y la tercera: no hay «entrenamiento»: basta guardar los datos, y el coste está en calcular distancias al clasificar.",
"_head": "En pocas ideas",
"_items": [
"Para obtener una salida numérica se combinan las reglas con la media ponderada de Sugeno …",
"Fuera de la lógica difusa, el clasificador kNN (k vecinos más cercanos) decide la clase de un…",
"No hay «entrenamiento»: basta guardar los datos, y el coste está en calcular distancias al…"
]
},
{
"t": "end",
"items": [
"Para obtener una salida numérica se combinan las reglas con la media ponderada de…",
"Fuera de la lógica difusa, el clasificador kNN (k vecinos más cercanos) decide la clase…",
"No hay «entrenamiento»: basta guardar los datos, y el coste está en calcular distancias…"
],
"d": 7,
"say": "Repasemos. Para obtener una salida numérica se combinan las reglas con la media ponderada de Sugeno : z^{*}=(Σ w_{i}z_{i})/(Σ w_{i}), con z_{i} la salida de cada regla y w_{i} su grado de activación. No hay «entrenamiento»: basta guardar los datos, y el coste está en calcular distancias al clasificar. Con esto ya tienes lo importante de sugeno y kNN."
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
"cap": "Es útil cuando las reglas se expresan con lenguaje natural.",
"say": "Vamos con lógica difusa. La lógica difusa describe variables con grados de pertenencia entre 0 y 1, en lugar de verdadero o falso. Es útil cuando las reglas se expresan con lenguaje natural."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, conjuntos difusos con funciones de pertenencia (triangular, trapezoidal). Después, reglas del tipo «si la temperatura es alta y la presión es baja, entonces...». Y por último, defuzzificación : convierte el resultado difuso en un valor concreto, por ejemplo por centroide."
},
{
"t": "end",
"items": [
"La lógica difusa describe variables con grados de pertenencia entre 0 y 1, en lugar de…",
"Conjuntos difusos con funciones de pertenencia (triangular, trapezoidal).",
"Reglas del tipo «si la temperatura es alta y la presión es baja, entonces...»."
],
"d": 7,
"say": "Repasemos. La lógica difusa describe variables con grados de pertenencia entre 0 y 1, en lugar de verdadero o falso. Conjuntos difusos con funciones de pertenencia (triangular, trapezoidal). Con esto ya tienes lo importante de lógica difusa."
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
"cap": "No tiene fase de entrenamiento: todo el coste está en la predicción.",
"say": "Vamos con k-vecinos más cercanos (kNN). KNN clasifica un dato según la clase mayoritaria de sus k vecinos más cercanos en el espacio de atributos. No tiene fase de entrenamiento: todo el coste está en la predicción."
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
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. Dice que d(x,y)=√(Σ_{i} (x_{i}-y_{i})^{2}). No la memorices sin más: piensa qué pasa si cambias cada término."
},
{
"t": "text",
"head": "Cuidado",
"body": "Los atributos deben normalizarse. Si una variable tiene escala grande, domina la distancia y el resultado queda sesgado.",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. Los atributos deben normalizarse. Si una variable tiene escala grande, domina la distancia y el resultado queda sesgado."
},
{
"t": "end",
"items": [
"d(x,y)=√(Σ_{i} (x_{i}-y_{i})^{2})",
"KNN clasifica un dato según la clase mayoritaria de sus k vecinos más cercanos en el…"
],
"d": 7,
"say": "Repasemos. KNN clasifica un dato según la clase mayoritaria de sus k vecinos más cercanos en el espacio de atributos. Con esto ya tienes lo importante de k-vecinos más cercanos (kNN)."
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
"cap": "Defuzzificación de Sugeno (media ponderada): donde w_{i} es el grado de activación de la regla i y z_{i} su salida.",
"say": "Vamos con fórmulas y conceptos que hay que saber · Lógica difusa y kNN. Funciones de pertenencia: Operadores: Y → mín(μ_{1},μ_{2}) (o μ_{1}·μ_{2}) · O → máx(μ_{1},μ_{2}) · NO → 1-μ. Defuzzificación de Sugeno (media ponderada): donde w_{i} es el grado de activación de la regla i y z_{i} su salida."
},
{
"t": "img",
"src": "reels-img/t10-6.webp",
"head": "Míralo en la figura",
"d": 9,
"cap": "Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen.",
"say": "Mira esta figura del tema. Mueve los controles y observa cómo cambia el resultado: es el mismo cálculo que hay que saber hacer a mano en el examen."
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
"cap": "Apúntatela: es la que más se usa en los ejercicios.",
"say": "Ahora, la fórmula que tienes que dominar. No la memorices sin más: piensa qué pasa si cambias cada término."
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
"cap": "Estas suelen aparecer en el mismo tipo de ejercicio.",
"say": "Junto a ella suelen aparecer estas otras."
},
{
"t": "end",
"items": [
"μ_{triangle}(x;a,b,c)=máx(0, mín((x-a)/(b-a), (c-x)/(c-b)))",
"Funciones de pertenencia: Operadores: Y → mín(μ_{1},μ_{2}) (o μ_{1}·μ_{2}) · O →…"
],
"d": 7,
"say": "Repasemos. Funciones de pertenencia: Operadores: Y → mín(μ_{1},μ_{2}) (o μ_{1}·μ_{2}) · O → máx(μ_{1},μ_{2}) · NO → 1-μ. Con esto ya tienes lo importante de fórmulas y conceptos que hay que saber · Lógica difusa y kNN."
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
"cap": "",
"say": "Vamos con método paso a paso · Lógica difusa y kNN."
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
"cap": "Léelo una vez y explícalo con tus palabras: así se queda.",
"say": "Primero, para un controlador difuso: define los conjuntos de cada entrada (normalmente 3 o 5: bajo, medio, alto), escribe la tabla de reglas, calcula los grados con las funciones de pertenencia, el peso de cada regla con el mínimo y la salida con la media ponderada. Después, comprueba la partición: en una partición bien hecha, para cualquier entrada la suma de los grados de pertenencia vale 1 y hay como mucho dos conjuntos activos. Luego, para kNN: lee los datos, normaliza cada atributo, calcula la distancia del punto nuevo a todos, ordena, toma los k primeros y vota. Y por último, elige k impar en dos clases y prueba varios valores: k pequeño se ajusta al ruido, k grande suaviza de más."
},
{
"t": "text",
"head": "Cuidado",
"body": "No normalizar antes de calcular distancias en kNN. Es el error que más distorsiona el resultado. Elegir k par en un problema de dos clases y tener que inventar un criterio de desempate. En Sugeno, sumar las…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan.",
"say": "Ojo, porque aquí es donde más se falla. No normalizar antes de calcular distancias en kNN. Es el error que más distorsiona el resultado."
},
{
"t": "end",
"items": [
"Para un controlador difuso: define los conjuntos de cada entrada (normalmente 3 o 5…",
"Comprueba la partición: en una partición bien hecha, para cualquier entrada la suma de…",
"Para kNN: lee los datos, normaliza cada atributo, calcula la distancia del punto nuevo…"
],
"d": 7,
"say": "Repasemos. Comprueba la partición: en una partición bien hecha, para cualquier entrada la suma de los grados de pertenencia vale 1 y hay como mucho dos conjuntos activos. Para kNN: lee los datos, normaliza cada atributo, calcula la distancia del punto nuevo a todos, ordena, toma los k primeros y vota. Con esto ya tienes lo importante de método paso a paso · Lógica difusa y kNN."
}
]
}
];
