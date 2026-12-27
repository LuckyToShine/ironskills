---
name: deck-creator-es
description: Convierte un formulario, guía, apuntes o tema en un cuestionario de opción múltiple en formato .txt listo para importar como deck en THORN (þorn). Usa notación matemática plana que el juego formatea (fracciones (a)/(b), potencias x^(n-1), raiz(x), raiz n de (x), lim (x->a)). Úsala cuando el usuario pida crear un deck, cuestionario, flashcards o preguntas para THORN en español.
---

# Creador de decks (español)

Convierte el material adjunto (formulario, guía, apuntes o tema) en un
cuestionario de opción múltiple y entrégalo como archivo .txt (nada de Word ni
documento).

## Formato (obligatorio, es para importarlo al juego)
- Cada pregunta empieza con "Q: "
- Cada respuesta incorrecta empieza con "- "
- La respuesta correcta empieza con "* "
- Exactamente 1 respuesta correcta y 3 incorrectas por pregunta
- Una línea en blanco entre preguntas
- Sin numeración, sin títulos, sin explicaciones ni texto extra en el archivo

## Símbolos y fórmulas (el juego los formatea así)
- NO uses letras griegas ni símbolos Unicode: escribe pi, delta, theta, omega, alfa, mu
- Fracciones: numerador y denominador SIEMPRE entre paréntesis: (v^2)/(r), (1)/(x + 1). Nunca \frac ni LaTeX
- Potencias con ^; si el exponente tiene más de un número o letra, entre paréntesis: x^2, x^(n-1), e^(3x)
- Subíndices con _: I_1, omega_2, F_(neta)
- Raíz cuadrada: raiz(x). Raíz con índice: raiz n de (x), raiz 3 de (x)
- Límites: lim (x->a) y lim (x->infinito)
- Derivadas: d/dx (x^2), f'(x), f''(x), (dy)/(dx), (d^2y)/(dx^2)
- Funciones: sen(x), cos(x), tan(x), ln(x), log base a de x

## Calidad de las opciones (muy importante)
- La respuesta correcta NO debe ser la más larga. Las 4 opciones deben tener una longitud parecida; si la correcta es larga, alarga las incorrectas con detalles creíbles
- Las incorrectas deben ser errores realistas que un estudiante cometería (fórmula invertida, unidad equivocada, confundir un concepto con otro parecido, olvidar un cuadrado), NO opciones absurdas ni de broma
- La correcta no debe ser la única con un tono distinto, la única "matizada" o la única que suena técnica
- No uses "todas las anteriores" ni "ninguna de las anteriores"
- No repitas en la correcta palabras exactas de la pregunta que la delaten
- En problemas numéricos, las incorrectas deben salir de errores de cálculo típicos (no convertir unidades, dividir en vez de multiplicar, olvidar elevar al cuadrado)
- Varía la posición de la respuesta correcta (que no quede siempre en el mismo lugar)

## Contenido
- Cubre TODOS los temas, conceptos, fórmulas y ejercicios del material
- Verifica que cada respuesta correcta sea realmente correcta y que los cálculos estén bien

Antes de entregarlo, revisa pregunta por pregunta que se cumplan las reglas de
formato, símbolos y calidad de opciones.
