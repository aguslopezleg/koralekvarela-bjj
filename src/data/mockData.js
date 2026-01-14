// Datos mock para la academia Koralek Varela

export const scheduleData = [
  {
    day: 'Lunes',
    classes: [
      { time: '20:00 - 21:30', level: 'Todos los niveles', type: 'Gi' },
    ]
  },
  {
    day: 'Martes',
    classes: []
  },
  {
    day: 'Miércoles',
    classes: [
      { time: '20:00 - 21:30', level: 'Todos los niveles', type: 'Gi' },
    ]
  },
  {
    day: 'Jueves',
    classes: []
  },
  {
    day: 'Viernes',
    classes: [
      { time: '19:00 - 20:30', level: 'Todos los niveles', type: 'Gi' },
    ]
  },
  {
    day: 'Sábado',
    classes: [
      { time: '10:00 - 11:30', level: 'Todos los niveles', type: 'Gi' },
    ]
  },
];

export const trainersData = [
  {
    id: 1,
    name: 'Patricio Varela',
    belt: 'Faixa Preta 2º Grau',
    experience: '15 años de experiencia',
    image: 'https://via.placeholder.com/400x400/0B0B0B/FFFFFF?text=PV'
  }
];

export const testimonialsData = [
  {
    id: 1,
    name: 'Miguel Ángel',
    text: 'Patricio Varela cambió mi vida. No solo aprendí a defenderme, sino que gané disciplina y confianza. Es un profesor excepcional.',
    belt: 'Cinturón Azul'
  },
  {
    id: 2,
    name: 'Laura Sánchez',
    text: 'Como mujer, siempre tuve dudas sobre entrar al mundo del BJJ. Aquí me recibieron con respeto y profesionalismo. Es mi segunda familia.',
    belt: 'Cinturón Blanco'
  },
  {
    id: 3,
    name: 'Roberto Díaz',
    text: 'Llevo 3 años entrenando y cada día aprendo algo nuevo. El ambiente es competitivo pero respetuoso. Altamente recomendado.',
    belt: 'Cinturón Púrpura'
  },
  {
    id: 4,
    name: 'Sofía Torres',
    text: 'Mi hijo entrena aquí y ha mejorado increíblemente en disciplina y autocontrol. Los valores que enseñan van más allá del tatami.',
    belt: 'Madre de alumno'
  }
];

export const valuesData = [
  {
    id: 1,
    title: 'Disciplina',
    description: 'La constancia y el esfuerzo diario son la base del progreso. Cada entrenamiento cuenta.',
    icon: '🥋'
  },
  {
    id: 2,
    title: 'Respeto',
    description: 'En el tatami y fuera de él. Respeto a los compañeros, instructores y al arte marcial.',
    icon: '🙏'
  },
  {
    id: 3,
    title: 'Constancia',
    description: 'El camino del guerrero no tiene final. La perseverancia es la clave del éxito.',
    icon: '💪'
  }
];
