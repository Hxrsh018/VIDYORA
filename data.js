
const VIDYORA_DATA = {
    subjects: [
        "Mathematics",
        "Science",
        "English",
        "Hindi",
        "Social Science",
        "Computer Science"
    ],

    library: [
        {
            id: 1,
            title: "Force and Motion",
            subject: "Science",
            description: "Understand force, motion, speed and acceleration.",
            content: "Force is a push or pull acting on an object. Motion is the change in position of an object with time. Speed is distance travelled per unit time. Acceleration is the rate of change of velocity."
        },
        {
            id: 2,
            title: "Number Systems",
            subject: "Mathematics",
            description: "Explore natural, whole, integer and rational numbers.",
            content: "A number system is a way of representing numbers. Natural numbers begin with 1, whole numbers include 0, integers include negative numbers and rational numbers can be expressed as p/q where q is not zero."
        },
        {
            id: 3,
            title: "Sound Waves",
            subject: "Science",
            description: "Explore frequency, amplitude and sound propagation.",
            content: "Sound is produced by vibrating objects. It travels through a medium as a mechanical wave. Frequency determines pitch, while amplitude is related to loudness."
        },
        {
            id: 4,
            title: "Linear Equations",
            subject: "Mathematics",
            description: "Learn how to solve linear equations.",
            content: "A linear equation is an equation in which the highest power of the variable is one. Example: 2x + 4 = 10. Subtracting 4 gives 2x = 6, so x = 3."
        },
        {
            id: 5,
            title: "The Solar System",
            subject: "Science",
            description: "Discover planets, stars and the solar system.",
            content: "The Solar System consists of the Sun, eight planets, their moons and many smaller celestial objects. The Sun is its central star."
        },
        {
            id: 6,
            title: "Computer Fundamentals",
            subject: "Computer Science",
            description: "Learn hardware, software and computer basics.",
            content: "A computer is an electronic device that accepts input, processes data, stores information and produces output. Hardware refers to physical components, while software consists of programs."
        },
        {
            id: 7,
            title: "Grammar Essentials",
            subject: "English",
            description: "Learn basic English grammar concepts.",
            content: "Grammar is the system of rules used to construct sentences. It includes nouns, pronouns, verbs, adjectives, adverbs, tenses and sentence structure."
        },
        {
            id: 8,
            title: "Democracy",
            subject: "Social Science",
            description: "Understand democratic government and citizenship.",
            content: "Democracy is a form of government in which people choose their representatives through elections. It promotes participation, equality and accountability."
        }
    ],

    quizzes: {
        Science: [
            {
                question: "What is the SI unit of force?",
                options: ["Joule", "Newton", "Watt", "Pascal"],
                answer: 1,
                explanation: "Newton is the SI unit of force."
            },
            {
                question: "Which planet is known as the Red Planet?",
                options: ["Venus", "Jupiter", "Mars", "Saturn"],
                answer: 2,
                explanation: "Mars appears reddish because of iron oxide on its surface."
            },
            {
                question: "Sound travels fastest through:",
                options: ["Vacuum", "Solids", "Gases", "Empty space"],
                answer: 1,
                explanation: "Sound generally travels fastest through solids."
            }
        ],

        Mathematics: [
            {
                question: "What is the square of 12?",
                options: ["124", "144", "122", "164"],
                answer: 1,
                explanation: "12 × 12 = 144."
            },
            {
                question: "What is the value of 5²?",
                options: ["10", "15", "25", "50"],
                answer: 2,
                explanation: "5 × 5 = 25."
            },
            {
                question: "What is the value of 3x when x = 4?",
                options: ["7", "12", "16", "24"],
                answer: 1,
                explanation: "3 × 4 = 12."
            }
        ],

        "General Knowledge": [
            {
                question: "What is the capital of India?",
                options: ["Mumbai", "New Delhi", "Kolkata", "Chennai"],
                answer: 1,
                explanation: "New Delhi is the capital of India."
            },
            {
                question: "Which is the largest ocean?",
                options: ["Atlantic", "Indian", "Pacific", "Arctic"],
                answer: 2,
                explanation: "The Pacific Ocean is the largest ocean."
            },
            {
                question: "Which gas do plants absorb?",
                options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"],
                answer: 1,
                explanation: "Plants absorb carbon dioxide during photosynthesis."
            }
        ]
    },

    labs: [
        {
            id: "motion",
            title: "Motion Simulator",
            category: "Physics",
            description: "Explore distance, speed and time.",
            type: "motion"
        },
        {
            id: "gravity",
            title: "Gravity Explorer",
            category: "Physics",
            description: "Explore how gravity affects falling objects.",
            type: "gravity"
        },
        {
            id: "ohms",
            title: "Ohm's Law Lab",
            category: "Electricity",
            description: "Explore the relationship between voltage, current and resistance.",
            type: "ohms"
        },
        {
            id: "pendulum",
            title: "Pendulum Lab",
            category: "Physics",
            description: "Explore how pendulum length affects its time period.",
            type: "pendulum"
        }
    ]
};
