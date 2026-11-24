/* Lantern Homeschool — Language Lab: six more Spanish 2 lessons (November 2026).
   Days of the week, telling time, the market, describing people, directions and at the doctor.
   Appended to the end of Spanish 2 so saved progress stays matched. Same format as content-spanish2.js. */
(function () {
  const ES2 = window.LH_SPANISH2; if (!ES2) return;
  const I = (es, en, pic) => Object.assign({ es, en }, typeof pic === 'number' ? { n: pic } : { p: pic });
  ES2.units.push(
    { id: 'b-dias', t: 'Los días de la semana', en: 'Days of the week', items: [
      I('lunes', 'Monday', '1️⃣📅'), I('martes', 'Tuesday', '2️⃣📅'), I('miércoles', 'Wednesday', '3️⃣📅'), I('jueves', 'Thursday', '4️⃣📅'),
      I('viernes', 'Friday', '5️⃣📅'), I('sábado', 'Saturday', '6️⃣🎉'), I('domingo', 'Sunday', '7️⃣☀️'), I('el fin de semana', 'the weekend', '🛝🎈')],
      story: { es: 'El lunes voy a la clase de inglés. El miércoles juego fútbol. El viernes como pizza con mi familia. El fin de semana vamos a la playa. ¡Me gusta el sábado!', en: 'On Monday I go to English class. On Wednesday I play soccer. On Friday I eat pizza with my family. On the weekend we go to the beach. I like Saturday!',
        q: [['¿Qué día juega fútbol?', 'El miércoles', 'El lunes', 'El viernes', 'El domingo'], ['¿Cuándo come pizza?', 'El viernes', 'El martes', 'El jueves', 'El lunes'], ['¿Adónde van el fin de semana?', 'A la playa', 'A la escuela', 'Al hospital', 'Al banco']] },
      mission: { es: 'Cada mañana esta semana, di qué día es: "Hoy es…".', en: 'Every morning this week, say what day it is: "Hoy es…" (Today is…).' } },
    { id: 'b-hora', t: '¿Qué hora es?', en: 'Telling time', items: [
      I('Es la una', 'It\'s one o\'clock', '🕐'), I('Son las dos', 'It\'s two o\'clock', '🕑'), I('Son las tres y media', 'It\'s three thirty', '🕞'), I('Son las cinco y cuarto', 'It\'s a quarter past five', '🕔'),
      I('Es mediodía', 'It\'s noon', '🕛☀️'), I('Es medianoche', 'It\'s midnight', '🕛🌙'), I('por la mañana', 'in the morning', '🌅'), I('por la noche', 'at night', '🌃')],
      story: { es: 'Me levanto a las siete por la mañana. A las ocho y media empiezo la escuela en casa. Es mediodía y como con mi familia. Por la noche, a las nueve, duermo.', en: 'I get up at seven in the morning. At eight thirty I start homeschool. It\'s noon and I eat with my family. At night, at nine, I sleep.',
        q: [['¿A qué hora se levanta?', 'A las siete', 'A las nueve', 'A las ocho', 'A mediodía'], ['¿Cuándo empieza la escuela?', 'A las ocho y media', 'A las siete', 'A medianoche', 'A las cinco'], ['¿Qué hace a las nueve de la noche?', 'Duerme', 'Come', 'Corre', 'Lee']] },
      mission: { es: 'Tres veces hoy, mira un reloj y pregunta a alguien: "¿Qué hora es?". Contesta en español.', en: 'Three times today, look at a clock and ask someone "¿Qué hora es?". Answer in Spanish.' } },
    { id: 'b-mercado', t: 'En el mercado', en: 'At the market', items: [
      I('el mango', 'the mango', '🥭'), I('la piña', 'the pineapple', '🍍'), I('el guineo', 'the banana (DR)', '🍌'), I('el aguacate', 'the avocado', '🥑'),
      I('el coco', 'the coconut', '🥥'), I('la sandía', 'the watermelon', '🍉'), I('la chinola', 'the passion fruit (DR)', '🟡🍈'), I('Una libra, por favor', 'One pound, please', '⚖️🙏')],
      story: { es: 'Abuela y yo vamos al mercado. Ella compra una piña, tres mangos y un aguacate grande. Yo quiero un coco. El señor dice: "Son doscientos pesos." Abuela dice: "Gracias."', en: 'Grandma and I go to the market. She buys a pineapple, three mangoes and a big avocado. I want a coconut. The man says, "That\'s two hundred pesos." Grandma says, "Thank you."',
        q: [['¿Con quién va al mercado?', 'Con la abuela', 'Con el padre', 'Con el maestro', 'Solo'], ['¿Cuántos mangos compra la abuela?', 'Tres', 'Uno', 'Cinco', 'Diez'], ['¿Qué quiere el niño?', 'Un coco', 'Una sandía', 'Un guineo', 'Una piña']] },
      mission: { es: 'En el mercado o en la cocina, nombra en español cinco frutas que ves.', en: 'At the market or in the kitchen, name five fruits you see in Spanish.' } },
    { id: 'b-personas', t: '¿Cómo es?', en: 'Describing people', items: [
      I('Es alto', 'He is tall', '🧍⬆️'), I('Es baja', 'She is short', '🧍‍♀️⬇️'), I('Tiene el pelo largo', 'Has long hair', '👩‍🦰'), I('Tiene el pelo corto', 'Has short hair', '👦'),
      I('Es simpático', 'He is nice', '😊'), I('Es inteligente', 'Is smart', '🧠'), I('Es fuerte', 'Is strong', '💪'), I('Es divertida', 'She is fun', '🤪')],
      story: { es: 'Mi hermana se llama Sofía. Es baja y tiene el pelo largo. Es muy divertida. Mi primo Luis es alto y fuerte. Tiene el pelo corto y es simpático.', en: 'My sister\'s name is Sofía. She is short and has long hair. She is very fun. My cousin Luis is tall and strong. He has short hair and is nice.',
        q: [['¿Cómo es Sofía?', 'Baja', 'Alta', 'Fuerte', 'Seria'], ['¿Quién tiene el pelo corto?', 'Luis', 'Sofía', 'La abuela', 'Nadie'], ['¿Cómo es Luis?', 'Alto y fuerte', 'Bajo y triste', 'Pequeño', 'Aburrido']] },
      mission: { es: 'Describe a una persona de tu familia con tres palabras en español.', en: 'Describe someone in your family with three Spanish words.' } },
    { id: 'b-dir', t: '¿Dónde está?', en: 'Directions', items: [
      I('a la derecha', 'to the right', '➡️'), I('a la izquierda', 'to the left', '⬅️'), I('todo recto', 'straight ahead', '⬆️'), I('la esquina', 'the corner', '↩️🏙️'),
      I('cerca', 'near', '🤏'), I('lejos', 'far', '🔭'), I('aquí', 'here', '📍'), I('allí', 'there', '👉')],
      story: { es: '—Perdón, ¿dónde está la panadería? —Está cerca. Camina todo recto y en la esquina dobla a la derecha. La panadería está allí, a la izquierda del banco. —¡Muchas gracias!', en: '"Excuse me, where is the bakery?" "It\'s close. Walk straight ahead and at the corner turn right. The bakery is there, to the left of the bank." "Thank you very much!"',
        q: [['¿Está lejos la panadería?', 'No, está cerca', 'Sí, muy lejos', 'Está en la playa', 'No hay panadería'], ['¿Dónde dobla?', 'En la esquina', 'En la playa', 'En el parque', 'En la casa'], ['¿Hacia dónde dobla?', 'A la derecha', 'A la izquierda', 'Atrás', 'Arriba']] },
      mission: { es: 'Esconde un juguete. Guía a alguien con palabras en español: "a la derecha", "a la izquierda", "todo recto".', en: 'Hide a toy. Guide someone to it using Spanish: "a la derecha", "a la izquierda", "todo recto".' } },
    { id: 'b-medico', t: 'En el médico', en: 'At the doctor', items: [
      I('Me duele la cabeza', 'My head hurts', '🤕'), I('Me duele el estómago', 'My stomach hurts', '🤢'), I('Me duele la garganta', 'My throat hurts', '😷'), I('Tengo fiebre', 'I have a fever', '🤒'),
      I('Estoy enfermo', 'I am sick', '🛌'), I('la doctora', 'the doctor (woman)', '👩‍⚕️'), I('la medicina', 'the medicine', '💊'), I('¡Que te mejores!', 'Get well soon!', '💐')],
      story: { es: 'Pedro está enfermo. Tiene fiebre y le duele la garganta. Va a la doctora con su papá. La doctora dice: "Toma esta medicina, bebe agua y descansa." Su hermana le dice: "¡Que te mejores!"', en: 'Pedro is sick. He has a fever and his throat hurts. He goes to the doctor with his dad. The doctor says, "Take this medicine, drink water and rest." His sister tells him, "Get well soon!"',
        q: [['¿Qué le duele a Pedro?', 'La garganta', 'El pie', 'La mano', 'El ojo'], ['¿Con quién va a la doctora?', 'Con su papá', 'Con su abuela', 'Solo', 'Con su perro'], ['¿Qué dice la doctora?', 'Toma medicina, bebe agua y descansa', 'Corre mucho', 'Come pizza', 'Ve a la playa']] },
      mission: { es: 'Juega al médico con tu familia: una persona dice qué le duele en español y la otra es el médico.', en: 'Play doctor with your family: one person says what hurts in Spanish and the other is the doctor.' } }
  );
})();
