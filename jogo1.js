
// ===== PAÍS E IDIOMA (v22) =====
const PAISES={ar:['Argentina','Argentina'],bo:['Bolívia','Bolivia'],br:['Brasil','Brasil'],cl:['Chile','Chile'],co:['Colômbia','Colombia'],ec:['Equador','Ecuador'],gy:['Guiana','Guyana'],py:['Paraguai','Paraguay'],pe:['Peru','Perú'],sr:['Suriname','Surinam'],uy:['Uruguai','Uruguay'],ve:['Venezuela','Venezuela']};
const idiomaDe=c=>['br','gy','sr',null,''].includes(c)?'pt':'es';
let pais=null;try{pais=localStorage.getItem('fb_pais')}catch(e){}
const IDIOMA=idiomaDe(pais);
const original=el=>el.firstChild&&el.firstChild._pt||el.textContent;
// pares "português|espanhol"
const DIC=`Respire: sem fôlego, nem o melhor golpe sai.|Respira: sin aire, ni el mejor golpe sale.
Aperte “Agora!” com o marcador no verde.|Toca “¡Ahora!” con el marcador en el verde.
Errou a passagem? A próxima tentativa fica mais fácil.|¿Fallaste el pase? El próximo intento será más fácil.
Oss! Bora pro tatame.|¡Oss! Vamos al tatami.
Carregando…|Cargando…
Começar|Empezar
Modo carreira|Modo carrera
Luta rápida|Lucha rápida
Customizar|Personalizar
Faixas|Cinturones
Nova carreira: escolha um save|Nueva carrera: elige una partida
Nova carreira|Nueva carrera
Suas carreiras|Tus carreras
Nenhuma carreira ainda|Todavía no hay carreras
Técnicas|Técnicas
Habilidades|Habilidades
Configurações|Ajustes
Nome do personagem|Nombre del personaje
Gráficos|Gráficos
Leve|Bajo
Médio|Medio
Alto|Alto
Dificuldade da luta rápida|Dificultad de la lucha rápida
Dificuldade|Dificultad
Fácil|Fácil
Difícil|Difícil
Muito difícil|Muy difícil
Equilibrado|Parejo
Conta|Cuenta
Voltar ao lobby|Volver al lobby
Voltar pro treino|Volver al entrenamiento
Voltar à academia|Volver a la academia
Voltar à rua|Volver a la calle
Voltar ao torneio|Volver al torneo
Voltar para casa|Volver a casa
Voltar|Volver
Aparência|Apariencia
Cor do kimono|Color del kimono
Cor do cabelo|Color del pelo
Seus pontos fortes|Tus puntos fuertes
Seu bônus|Tu bonificación
Escolha 2 bônus|Elige 2 bonificaciones
Escolha 2|Elige 2
Escolha o adversário|Elige al rival
Próximo exercício|Siguiente ejercicio
Próximo|Siguiente
Pronto|Listo
Curto|Corto
Volumoso|Voluminoso
Raspado|Rapado
Moicano|Mohicano
Volumoso|Voluminoso
Bigode|Bigote
Barba|Barba
Branco|Blanco
Azul|Azul
Preto|Negro
Força!|¡Fuerza!
Força|Fuerza
Resistência|Resistencia
Velocidade|Velocidad
Técnica +2 e resistência +2|Técnica +2 y resistencia +2
Técnica|Técnica
mais fôlego|más aire
troca posição melhor|cambia mejor de posición
finaliza melhor|finaliza mejor
defende melhor|defiende mejor
finaliza e escapa mais fácil|finaliza y escapa más fácil
marcador mais lento|marcador más lento
golpes entram mais|los golpes entran más
Entrar|Entrar
Criar conta|Crear cuenta
Esqueci a senha|Olvidé mi contraseña
Senha (6 ou mais)|Contraseña (6 o más)
Nova senha (6 ou mais)|Nueva contraseña (6 o más)
Senha atual|Contraseña actual
Mudar senha|Cambiar contraseña
Mudar nome|Cambiar nombre
Novo nome|Nuevo nombre
Senha|Contraseña
E-mail ou senha errados.|Correo o contraseña incorrectos.
E-mail inválido.|Correo inválido.
E-mail|Correo
Sair da conta|Cerrar sesión
Conectado:|Conectado:
Progresso sincronizado.|Progreso sincronizado.
Sincronizar|Sincronizar
Conectando... verifique a internet.|Conectando... revisa tu internet.
Jogar sem conta|Jugar sin cuenta
Jogar|Jugar
Você|Tú
Respirar|Respirar
respira|respira
Sair da luta|Salir de la lucha
Sair da história|Salir de la historia
Sair pra rua|Salir a la calle
Sair|Salir
Continuar na rua|Seguir en la calle
Continuar|Continuar
Pular conversa|Saltar conversación
Pausa|Pausa
Agora não|Ahora no
Agora!|¡Ahora!
Combate!|¡Combate!
Exame de faixa!|¡Examen de cinturón!
Defendeu!|¡Defendió!
Escapou!|¡Escapó!
Bateu! Tap, tap, tap|¡Se rindió! Tap, tap, tap
finalizou!|¡finalizó!
Toque rápido para finalizar!|¡Toca rápido para finalizar!
Toque rápido para escapar!|¡Toca rápido para escapar!
Turno|Turno
Mata-leão|Mataleón
Puxar guarda|Jalar a la guardia
Passar guarda|Pasar la guardia
Abrir guarda|Abrir la guardia
Fechar meia-guarda|Cerrar media guardia
Repor guarda|Reponer guardia
Raspagem de tesoura|Barrida de tijera
Raspagem|Barrida
Armlock voador|Armlock volador
Chave de pé|Llave de pie
Guilhotina|Guillotina
Triângulo|Triángulo
Montar|Montar
Pegar as costas|Tomar la espalda
Ir pras costas|Ir a la espalda
Controlar as costas|Controlar la espalda
Passar pra montada|Pasar a la montada
Estrangular com a gola|Estrangular con la solapa
Estrangulamento|Estrangulación
Escapar|Escapar
Soltar e levantar|Soltar y levantarse
Virar e levantar|Girar y levantarse
Levantar|Levantarse
Joelho na barriga|Rodilla en el abdomen
Baiana|Derribo de dos piernas
Americana|Americana
Queda|Derribo
Em pé|De pie
Por cima na guarda aberta|Arriba en la guardia abierta
Guarda aberta|Guardia abierta
Por cima na meia-guarda|Arriba en la media guardia
Meia-guarda|Media guardia
Com o joelho na barriga|Con la rodilla en el abdomen
Por cima na guarda|Arriba en la guardia
Fazendo guarda|En guardia
Cem quilos, por cima|Cien kilos, arriba
Cem quilos, por baixo|Cien kilos, abajo
Montado, por baixo|Montada, abajo
Montado|En la montada
Nas costas|En la espalda
Com o adversário nas costas|Con el rival en la espalda
Montada|Montada
Costas|Espalda
Guarda|Guardia
Finalização!|¡Finalización!
(finalização)|(finalización)
Você é o de kimono branco.|Tú eres el del kimono blanco.
Mudar ângulo|Cambiar ángulo
Fôlego|Aire
Gás de campeão|Aire de campeón
Guarda fechada|Guardia cerrada
Guarda lateral (meia)|Media guardia
Casca grossa|Piel dura
Condicionamento|Acondicionamiento
Mobilidade|Movilidad
Sobrevivência|Supervivencia
de fôlego nas lutas.|de aire en las luchas.
Montar no adversário e usar a americana.|Montar al rival y usar la americana.
Pressão com o joelho vindo do controle lateral.|Presión con la rodilla desde el control lateral.
Estrangulamento com a manga na montada.|Estrangulación con la manga desde la montada.
Queda agarrando as duas pernas.|Derribo agarrando las dos piernas.
Armlock saltando, a partir da luta em pé.|Armlock saltando desde la lucha de pie.
Puxar para a guarda tradicional, de pernas fechadas.|Ir a la guardia tradicional, con las piernas cerradas.
Pés no quadril para raspar e atacar.|Pies en la cadera para barrer y atacar.
Prende uma perna do adversário.|Atrapa una pierna del rival.
Inverte a posição e vai por cima.|Invierte la posición y queda arriba.
Estrangulamento com as pernas.|Estrangulación con las piernas.
Puxa o braço e toma as costas.|Jala el brazo y toma la espalda.
Chave de ombro com as pernas.|Llave de hombro con las piernas.
O adversário acerta 7% menos.|El rival acierta 7% menos.
Chave de braço.|Llave de brazo.
Estrangulamento pela frente.|Estrangulación de frente.
Chave de ombro com as mãos.|Llave de hombro con las manos.
A posição mais dominante.|La posición más dominante.
Finalização no pé.|Finalización en el pie.
Estrangulamento pelas costas.|Estrangulación por la espalda.
Árvore de evolução|Árbol de evolución
Toque em uma habilidade para ver os detalhes.|Toca una habilidad para ver los detalles.
Desbloqueada|Desbloqueada
Desbloquear|Desbloquear
Precisa do nível|Necesitas el nivel
Libere antes:|Desbloquea antes:
Faltam pontos|Faltan puntos
Requer nível|Requiere nivel
· custa|· cuesta
ponto(s)|punto(s)
Fechar|Cerrar
Academia.|Academia.
Vitórias|Victorias
derrotas|derrotas
Treinar com alunos e mestres|Entrenar con alumnos y maestros
Treinar com Tuca|Entrenar con Tuca
Treinar com Lia|Entrenar con Lia
Caminho da Faixa Preta|Camino al Cinturón Negro
Avaliação do mestre|Evaluación del maestro
Estatísticas|Estadísticas
Árvore de habilidades|Árbol de habilidades
Agenda da semana|Agenda de la semana
Começar aula de hoje|Empezar la clase de hoy
Treino do dia concluído|Entrenamiento del día completado
Aguardar próxima aula|Esperar la próxima clase
Pontos livres:|Puntos libres:
(1 a cada 3 vitórias, +2 ao finalizar faixa superior, máximo 30 em cada)|(1 cada 3 victorias, +2 al finalizar un cinturón superior, máximo 30 en cada una)
Mestre Nando|Maestro Nando
Professor Nando|Profesor Nando
Professora Rê|Profesora Rê
Instrutor Léo|Instructor Léo
Mestre|Maestro
Grão-Mestre Ari|Gran Maestro Ari
Pai, olha! O que eles estão fazendo?|¡Papá, mira! ¿Qué están haciendo?
É jiu-jitsu, filho. Aqui funciona uma academia.|Es jiu-jitsu, hijo. Aquí hay una academia.
Deixa eu treinar? Por favor!|¿Me dejas entrenar? ¡Por favor!
Vamos entrar e conversar com o professor.|Entremos a hablar con el profesor.
Boa noite! Meu filho quer conhecer o jiu-jitsu.|¡Buenas noches! Mi hijo quiere conocer el jiu-jitsu.
Sejam bem-vindos! Podem entrar.|¡Bienvenidos! Pueden pasar.
Bem-vindo! Hoje é sem kimono mesmo.|¡Bienvenido! Hoy es sin kimono.
Primeiro movimento: a queda. Passo à frente, estica o pé e derruba.|Primer movimiento: el derribo. Un paso adelante, estira el pie y derriba.
Agora é você!|¡Ahora tú!
Dar a queda|Hacer el derribo
Muito bem! Amanhã você vem de kimono.|¡Muy bien! Mañana vienes con kimono.
Começa a sua história. Sua casa fica perto: ande até a academia do telhado azul.|Empieza tu historia. Tu casa está cerca: camina hasta la academia del techo azul.
Pai:|Papá:
Boa noite, professor. Vim trazer meu filho para continuar as aulas.|Buenas noches, profesor. Traje a mi hijo para seguir las clases.
Que bom ver vocês de volta! A partir de hoje, ele faz parte da nossa equipe.|¡Qué bueno verlos de vuelta! Desde hoy, él es parte de nuestro equipo.
Vou me esforçar bastante, professor!|¡Me voy a esforzar mucho, profesor!
Então vamos começar. Segunda, quarta e sexta, às 19:30.|Entonces empecemos. Lunes, miércoles y viernes, a las 19:30.
Chega mais. Você treinou muito para chegar aqui.|Acércate. Entrenaste mucho para llegar aquí.
Esta é a sua faixa azul. Parabéns!|Este es tu cinturón azul. ¡Felicidades!
Mas agora vai ficar mais difícil. Os adversários vêm mais fortes, e a roxa pede 20 níveis.|Pero ahora será más difícil. Los rivales llegan más fuertes, y el morado pide 20 niveles.
Pode vir, professor. Oss!|Adelante, profesor. ¡Oss!
Tem um aluno novo chegando na academia. Ele comentou que conhece você.|Está llegando un alumno nuevo a la academia. Dijo que te conoce.
Convidei essa pessoa para treinar com a nossa equipe. Vá dar as boas-vindas!|Invité a esa persona a entrenar con nosotros. ¡Ve a darle la bienvenida!
Oi! Eu te vi na rua e resolvi começar a treinar também.|¡Hola! Te vi en la calle y decidí empezar a entrenar también.
Vamos recebê-lo bem. Aqui todo mundo aprende junto.|Recibámoslo bien. Aquí todos aprendemos juntos.
Novo aluno:|Nuevo alumno:
Vale mais posição do que pressa. São 14 turnos; sem finalização, ganha quem tiver mais pontos.|La posición vale más que la prisa. Son 14 turnos; sin finalización, gana quien tenga más puntos.
Treine primeiro. A técnica é mais importante que a força.|Primero entrena. La técnica es más importante que la fuerza.
Sua passagem está evoluindo.|Tu pase está mejorando.
Não tenha pressa para finalizar.|No tengas prisa por finalizar.
Você está pronto para sua próxima graduação.|Estás listo para tu próxima graduación.
Derrota.|Derrota.
Você ainda precisa melhorar sua guarda.|Todavía tienes que mejorar tu guardia.
Apareceu um campeonato! São 8 lutas, e o campeão ganha 5 níveis. Quer ir?|¡Salió un campeonato! Son 8 luchas y el campeón gana 5 niveles. ¿Quieres ir?
Ir pro campeonato|Ir al campeonato
Hoje não|Hoy no
Você passou de fase!|¡Pasaste de fase!
Próxima luta|Siguiente lucha
Agora você é nível|Ahora eres nivel
Eliminado do campeonato. Na próxima vai!|Eliminado del campeonato. ¡La próxima será!
Fora do pódio: sem medalha e sem níveis. Na próxima vai!|Fuera del podio: sin medalla ni niveles. ¡La próxima será!
Vitória! Nível|¡Victoria! Nivel
Você ganhou um grau!|¡Ganaste un grado!
Aprendeu:|Aprendiste:
no treino.|en el entrenamiento.
Vitória|Victoria
Segunda: aquecimento e mobilidade.|Lunes: calentamiento y movilidad.
Quarta: aquecimento e mobilidade|Miércoles: calentamiento y movilidad
+ sessão especial/rolas.|+ sesión especial/rolls.
+ lutas ocasionais.|+ luchas ocasionales.
Sexta: dia de luta.|Viernes: día de lucha.
Horário: 19:30 às 21:00.|Horario: 19:30 a 21:00.
O aquecimento tem cinco exercícios; o dia de luta tem três lutas.|El calentamiento tiene cinco ejercicios; el día de lucha tiene tres luchas.
Aquecimento e Mobilidade + Lutas|Calentamiento y movilidad + luchas
Aquecimento e Mobilidade|Calentamiento y movilidad
Complete os cinco exercícios: polichinelos, corrida, fuga de quadril, flexão e abdominal.|Completa los cinco ejercicios: saltos de tijera, carrera, escape de cadera, flexiones y abdominales.
Começar polichinelos|Empezar saltos de tijera
Hoje são três lutas. Escolha seu parceiro para começar.|Hoy son tres luchas. Elige tu compañero para empezar.
Começar as lutas|Empezar las luchas
Escolha seu parceiro de treino.|Elige tu compañero de entrenamiento.
Lutar com|Luchar con
Luta 1 de 3|Lucha 1 de 3
Luta 2 de 3|Lucha 2 de 3
Luta 3 de 3|Lucha 3 de 3
Boa luta!|¡Buena lucha!
A luta terminou.|La lucha terminó.
3 concluídas hoje.|3 completadas hoy.
As três lutas do dia terminaram. Hora de voltar para casa.|Terminaron las tres luchas del día. Hora de volver a casa.
Ir para casa|Ir a casa
Polichinelos|Saltos de tijera
Corrida em volta do tatame · visão superior|Carrera alrededor del tatami · vista superior
Corrida em volta do tatame|Carrera alrededor del tatami
Fuga de quadril|Escape de cadera
Flexão de braço|Flexiones
Abdominal|Abdominales
Clique quando o marcador branco estiver dentro do quadrado verde.|Toca cuando el marcador blanco esté dentro del cuadro verde.
Vista de cima: corra junto com a turma. Acerte o verde 10 vezes.|Vista desde arriba: corre con el grupo. Acierta el verde 10 veces.
Visão superior: acerte o verde para completar cada trecho da corrida.|Vista superior: acierta el verde para completar cada tramo.
Acerte o verde para executar a movimentação corretamente.|Acierta el verde para hacer bien el movimiento.
Acerte o verde para completar cada flexão.|Acierta el verde para completar cada flexión.
Acerte o verde para completar cada abdominal.|Acierta el verde para completar cada abdominal.
Boa! O polichinelo foi executado corretamente.|¡Bien! El salto fue correcto.
Volta concluída! A turma correu ao redor do tatame.|¡Vuelta completada! El grupo corrió alrededor del tatami.
Boa fuga de quadril! O movimento foi concluído com técnica.|¡Buen escape de cadera! Hecho con técnica.
Boa flexão! Peito perto do chão e corpo reto.|¡Buena flexión! Pecho cerca del suelo y cuerpo recto.
Bom abdominal! Subiu com controle.|¡Buen abdominal! Subiste con control.
O professor está observando sua execução.|El profesor está observando tu ejecución.
Não foi no tempo certo. Corrija a execução e tente novamente.|No fue a tiempo. Corrige la ejecución e inténtalo de nuevo.
Acertos:|Aciertos:
ACERTAR!|¡ACERTAR!
concluído! Você acertou 10 movimentos.|¡completado! Acertaste 10 movimientos.
Finalizar treino e ir para casa|Terminar y volver a casa
Treino concluído! O professor encerrou a aula. Agora volte para casa e descanse.|¡Entrenamiento completado! El profesor terminó la clase. Vuelve a casa a descansar.
Treino encerrado! Você saiu da academia. Use WASD para caminhar até sua casa; não poderá entrar novamente até dormir.|¡Entrenamiento terminado! Saliste de la academia. Usa WASD para caminar a casa; no podrás entrar hasta dormir.
Entendi|Entendido
Você chegou em casa depois do treino. Descanse para avançar até a próxima aula.|Llegaste a casa. Descansa para avanzar a la próxima clase.
Dormir e avançar|Dormir y avanzar
Você está em casa. A academia só abre às 19:30. De manhã dá pra ir na loja de kimono.|Estás en casa. La academia abre a las 19:30. De mañana puedes ir a la tienda de kimonos.
Esperar a hora do treino|Esperar la hora del entrenamiento
A academia está fechada de manhã. Volte pra casa e espere a hora do treino (19:30).|La academia está cerrada de mañana. Vuelve a casa y espera (19:30).
A academia está fechada para você por hoje. Volte para casa, durma e retorne no próximo dia de treino.|La academia está cerrada para ti hoy. Vuelve a casa, duerme y regresa el próximo día.
Ir para a rua|Ir a la calle
Uma nova manhã|Una nueva mañana
A lua cruza o céu, a noite termina e o sol nasce sobre a cidade.|La luna cruza el cielo, termina la noche y sale el sol.
Você descansou. O próximo treino será às 19:30.|Descansaste. El próximo entrenamiento es a las 19:30.
Treino feito: vá pra casa dormir (telhado com placa)|Entrenamiento hecho: ve a dormir (techo con cartel)
Use o controle para andar · arraste para olhar|Usa el control para caminar · arrastra para mirar
arraste para olhar|arrastra para mirar
Conversar / convidar (E)|Hablar / invitar (E)
Correr (Shift)|Correr (Shift)
Loja de kimono fechada. Abre de manhã (06h–12h) e de noite (18h–00h).|Tienda cerrada. Abre de mañana (06–12h) y de noche (18–00h).
Loja de Kimono · você tem|Tienda de kimonos · tienes
Vestir|Usar
(entrada)|(inicial)
(muito bom)|(muy bueno)
(o melhor)|(el mejor)
Faltam|Faltan
Vai ganhar torneio!|¡Gana torneos!
moedas|monedas
TEMPO DE JIU-JÍTSU|TIEMPO DE JIU-JITSU
semana(s) de carreira|semana(s) de carrera
Segunda-feira|Lunes
Terça-feira|Martes
Quarta-feira|Miércoles
Quinta-feira|Jueves
Sexta-feira|Viernes
Sábado|Sábado
Domingo|Domingo
NOITE|NOCHE
DIA|DÍA
Rotina noturna|Rutina nocturna
Período diurno|Horario diurno
Faixa Branca, nível|Cinturón blanco, nivel
FAIXA|CINTURÓN
Faixa|Cinturón
faixa|cinturón
Branca|Blanco
Cinza|Gris
Amarela|Amarillo
Laranja|Naranja
Verde|Verde
Roxa|Morado
Marrom|Marrón
Preta|Negro
Coral|Coral
BRANCA|BLANCO
AZUL|AZUL
grau(s)|grado(s)
nível|nivel
Nível|Nivel
treinos vencidos|entrenamientos ganados
treinos|entrenamientos
próxima no nível|próximo en el nivel
Exame liberado no Modo carreira!|¡Examen liberado en el Modo carrera!
Conquistadas|Conseguidos
Trancadas|Bloqueados
Nenhuma.|Ninguno.
Medalhas:|Medallas:
Pai|Papá
Desistir do torneio? Você perde a vaga.|¿Abandonar el torneo? Pierdes tu lugar.
Sim, desistir|Sí, abandonar
Não|No
Desistir|Abandonar
Torneio muito difícil.|Torneo muy difícil.
Da faixa branca até a azul é impossível vencer este torneio.|Del cinturón blanco al azul es imposible ganar este torneo.
Aviso: da faixa branca até a azul é impossível vencer este torneio.|Aviso: del cinturón blanco al azul es imposible ganar este torneo.
Pedir torneio ao mestre|Pedir torneo al maestro
Acompanhar torneio|Seguir un torneo
Qual torneio você quer que eu procure?|¿Qué torneo quieres que busque?
Qual torneio você quer acompanhar?|¿Qué torneo quieres seguir?
O mestre já está procurando um torneio para você.|El maestro ya está buscando un torneo para ti.
Vou procurar. Se eu encontrar, te chamo no próximo dia, depois do treino.|Voy a buscar. Si encuentro, te llamo el próximo día, después del entrenamiento.
Ei! Procurei, mas não achei torneio desta vez. Pode pedir de novo.|¡Oye! Busqué, pero no encontré torneo. Puedes pedirlo otra vez.
Ei, vem cá! Encontrei um torneio para você.|¡Oye, ven! Encontré un torneo para ti.
Participar do treino especial|Participar en el entrenamiento especial
Participar|Participar
Prêmio:|Premio:
Torneio|Torneo
Novato|Novato
Experiente|Experimentado
Intermediário|Intermedio
Profissional|Profesional
Intercontinental|Intercontinental
Grupos · 1ª luta|Grupos · 1ª lucha
Grupos · 2ª luta|Grupos · 2ª lucha
Grupos · 3ª luta|Grupos · 3ª lucha
Oitavas de final|Octavos de final
Quartas de final|Cuartos de final
Semifinal|Semifinal
Final|Final
Dia|Día
de 3 ·|de 3 ·
Campeão:|Campeón:
CAMPEÃO!|¡CAMPEÓN!
Você ganhou|Ganaste
Você foi eliminado. Dá para continuar acompanhando.|Fuiste eliminado. Puedes seguir mirando.
Sua luta:|Tu lucha:
Encerrar torneio|Terminar torneo
Lutar|Luchar
Encerrar o dia e dormir no hotel|Terminar el día y dormir en el hotel
Ver o campeão|Ver al campeón
Próxima fase|Siguiente fase
Assistir luta por luta|Ver lucha por lucha
Ver quem está ganhando|Ver quién va ganando
Assistir|Ver
Placar|Marcador
Grupo|Grupo
vit.|vic.
aguardando|esperando
Venceu:|Ganó:
Você dormiu no hotel.|Dormiste en el hotel.
Vitória no torneio!|¡Victoria en el torneo!
Derrota no torneio.|Derrota en el torneo.
(kimono branco)|(kimono blanco)
(kimono azul)|(kimono azul)
Pular para o resultado|Saltar al resultado
Vá do hotel até a arena, no fim da avenida|Ve del hotel a la arena, al final de la avenida
Falha ao carregar. Recarregue a página.|Error al cargar. Recarga la página.
Um grau a cada 2 níveis (na preta, a cada 10).|Un grado cada 2 niveles (en el negro, cada 10).
Parabéns, agora você é faixa|¡Felicidades! Ahora eres cinturón
Mais um grau: uma listra branca na ponta da sua faixa.|Un grado más: una raya blanca en la punta de tu cinturón.
Boa. Continue treinando.|Bien. Sigue entrenando.
Perdeu. Professor: levanta, sacode o kimono e tenta de novo.|Perdiste. Profesor: levántate, sacude el kimono e inténtalo otra vez.
Professor:|Profesor:
Profª Rê|Profa. Rê
(marrom)|(marrón)
O começo: sobreviver e aprender a base.|El comienzo: sobrevivir y aprender la base.
Primeiros fundamentos firmes.|Primeros fundamentos firmes.
Movimentação e defesa ganham forma.|El movimiento y la defensa toman forma.
Começa a ligar um golpe no outro.|Empiezas a encadenar técnicas.
Jogo próprio aparecendo.|Aparece tu propio juego.
Base sólida; os treinos ficam duros.|Base sólida; los entrenamientos se endurecen.
Atleta respeitado, perigoso até para marrons.|Atleta respetado, peligroso incluso para los marrones.
Domínio avançado e refinamento.|Dominio avanzado y refinamiento.
Mestre da arte suave.|Maestro del arte suave.
Honra máxima: uma vida no tatame.|Honor máximo: una vida en el tatami.
Graduação máxima.|Graduación máxima.
Mestre Nando amarra a sua nova faixa|El Maestro Nando te ata tu nuevo cinturón
Ponto de partida|Punto de partida
3 vitórias em treino · Exame contra|3 victorias en entrenamiento · Examen contra
e 2 níveis|y 2 niveles
Para a faixa|Para el cinturón
Para a cinturón|Para el cinturón
vitórias em treino, depois o exame.|victorias en entrenamiento, luego el examen.
Exame liberado: durma primeiro.|Examen liberado: primero duerme.
exame liberado!|¡examen liberado!
Fazer exame da faixa|Hacer examen del cinturón
Exame:|Examen:
Dia de Luta|Día de lucha
Hoje é|Hoy es
. A próxima aula será em|. La próxima clase será en
dia(s), às 19:30.|día(s), a las 19:30.
A aula de hoje já terminou. Volte no próximo dia de treino.|La clase de hoy ya terminó. Vuelve el próximo día.
Luta|Lucha
Você concluiu os polichinelos. Seu corpo está aquecido.|Terminaste los saltos. Tu cuerpo está caliente.
Volta completa! Seu fôlego e resistência melhoraram.|¡Vuelta completa! Mejoraron tu aire y resistencia.
Boa fuga de quadril! Sua técnica de movimentação melhorou.|¡Buen escape de cadera! Mejoró tu técnica.
Hoje haverá uma sessão de lutas na quarta-feira.|Hoy habrá luchas, miércoles.
Treino especial de três semanas: o mestre preparou uma sessão extra.|Entrenamiento especial: el maestro preparó una sesión extra.
três semanas|especial
Treino especial concluído! Técnica +2 e resistência +2.|¡Entrenamiento especial completado! Técnica +2 y resistencia +2.
Aluno: Oi! A gente se vê na academia.|Alumno: ¡Hola! Nos vemos en la academia.
Pessoa:|Persona:
Oi! Você também treina jiu-jitsu?|¡Hola! ¿Tú también entrenas jiu-jitsu?
Aceito! Vou conhecer a academia.|¡Acepto! Iré a conocer la academia.
Hoje não consigo, mas obrigado pelo convite.|Hoy no puedo, pero gracias por invitarme.
Convidar para treinar|Invitar a entrenar
Não há ninguém perto agora. Caminhe pela rua para encontrar alguém.|No hay nadie cerca. Camina por la calle.
Não há ninguém perto o bastante. Caminhe até uma pessoa na rua.|No hay nadie cerca. Camina hasta una persona.
: Oi! Você também treina jiu-jitsu? Quer me convidar para conhecer sua academia?|: ¡Hola! ¿Tú también entrenas jiu-jitsu? ¿Me invitas a tu academia?
: Fechado! Vou aparecer na academia para treinar.|: ¡Hecho! Iré a entrenar a la academia.
Você chegou em casa, mas ainda não concluiu a rotina de hoje. Volte à academia para terminar o treino.|Llegaste a casa, pero no terminaste la rutina. Vuelve a la academia.
Você chegou em casa. A rotina terminou. Quer descansar e avançar até o próximo dia de aula?|Llegaste a casa. ¿Quieres descansar y avanzar al próximo día de clase?
Treinos de luta liberados hoje|Luchas disponibles hoy
Liberado somente nas sextas e nas quartas com sessão de luta|Solo los viernes y los miércoles con luchas
Volte para casa e durma para avançar o calendário|Vuelve a casa y duerme para avanzar
As aulas são segunda, quarta e sexta, às 19:30|Las clases son lunes, miércoles y viernes, a las 19:30
O árbitro levanta o braço do vencedor!|¡El árbitro levanta el brazo del ganador!
🏆 CAMPEÃO! +5 níveis.|🏆 ¡CAMPEÓN! +5 niveles.
Medalha de|Medalla de
ouro|oro
prata|plata
1º lugar|1.er lugar
2º lugar|2.º lugar
3º lugar|3.er lugar
níveis|niveles
1ª fase|1ª fase
árvore|árbol
· dia|· día
vazio|vacía
Apagar o Save|¿Borrar la partida
Toque de novo|Toca otra vez
Save|Partida
Não consegui salvar na nuvem.|No pude guardar en la nube.
Não consegui baixar o progresso.|No pude descargar el progreso.
Muitas tentativas. Espere um pouco.|Demasiados intentos. Espera un poco.
Sem internet.|Sin internet.
Digite o novo nome.|Escribe el nuevo nombre.
Nome trocado.|Nombre cambiado.
Senha trocada.|Contraseña cambiada.
A senha precisa de pelo menos 6 caracteres.|La contraseña necesita al menos 6 caracteres.
Esse e-mail já tem conta.|Ese correo ya tiene cuenta.
Algo deu errado. Tente de novo.|Algo salió mal. Inténtalo de nuevo.
Sem conexão com a conta. Verifique a internet.|Sin conexión con la cuenta. Revisa tu internet.
A conta online ainda não está ligada. Toque em Voltar.|La cuenta en línea no está activa. Toca Volver.
Para criar a conta, digite um e-mail de verdade.|Para crear la cuenta, escribe un correo real.
Digite o e-mail da conta e toque de novo.|Escribe el correo de la cuenta y toca otra vez.
Se esse e-mail tiver conta, chegará um link para trocar a senha. Veja também o spam.|Si ese correo tiene cuenta, llegará un enlace para cambiar la contraseña. Revisa el spam.
País:|País:
Queda agarrando as duas pernas.|Derribo agarrando las dos piernas.
Aquecimento concluído! Você terminou os três exercícios. Agora é hora de voltar para casa.|¡Calentamiento completado! Hora de volver a casa.
Repetições:|Repeticiones:
Clique no botão para completar cada repetição.|Toca el botón para completar cada repetición.
Fazer repetição|Hacer repetición
(árvore)|(árbol)
Mestre:|Maestro:
Procurei, mas não tem nenhum torneio. Vamos tentar na próxima semana.|Busqué, pero no hay ningún torneo. Probemos la próxima semana.
Encontrei um torneio para você.|Encontré un torneo para ti.
Não tem nenhum torneio por agora. Vamos ver de novo na próxima semana.|No hay torneo por ahora. Vemos otra vez la próxima semana.
Treino do dia concluído!|¡Entrenamiento del día completado!
Aquecimento concluído!|¡Calentamiento completado!
As três lutas do dia terminaram.|Terminaron las tres luchas del día.
Finalizar treino|Terminar entrenamiento
Ver treinos dos colegas|Ver entrenamientos de los compañeros
Qual treino você quer ver?|¿Qué entrenamiento quieres ver?
Barbearia: escolha o seu corte.|Barbería: elige tu corte.
Cor do cabelo|Color del pelo
Americano|Americano
Topete|Tupé
Coque samurai|Moño samurái
Longo|Largo`;
if(IDIOMA=='es'){
 const pares=DIC.split('\n').map(l=>l.split('|')),mapa=new Map(pares),esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 const re=new RegExp('(?<![\\p{L}])(?:'+pares.map(p=>p[0]).sort((a,b)=>b.length-a.length).map(esc).join('|')+')(?![\\p{L}])','gu');
 const tr=s=>s.trim()=='FAIXA BRANCA'?s:s.replace(re,m=>mapa.get(m));
 const no=n=>{if(n.nodeType==3){if(n.parentNode&&['SCRIPT','STYLE'].includes(n.parentNode.nodeName))return;if(n.nodeValue===n._es)return;const v=tr(n.nodeValue);if(v!==n.nodeValue){n._pt=n.nodeValue;n._es=v;n.nodeValue=v}}
  else if(n.nodeType==1&&n.nodeName!='SCRIPT'&&n.nodeName!='STYLE'){if(n.placeholder){const v=mapa.get(n.placeholder);if(v&&v!==n.placeholder)n.placeholder=v}n.childNodes.forEach(no)}};
 document.documentElement.lang='es';
 new MutationObserver(l=>l.forEach(m=>{if(m.type=='characterData')no(m.target);else m.addedNodes.forEach(no)})).observe(document.body,{subtree:true,childList:true,characterData:true});
 no(document.body);
}
