// boundaries.js
// boundaries format: [min_for_2, min_for_3, min_for_4, min_for_5, min_for_6, min_for_7]

const SUBJECT_DATA = {
    "Mathematics AA": {
        SL: {
            boundaries: [8, 17, 28, 43, 59, 75],
            components: [
                { type: "Paper 1", max: 80, weight: 40 },
                { type: "Paper 2", max: 80, weight: 40 },
                { type: "IA (Exploration)", max: 20, weight: 20 }
            ]
        },
        HL: {
            boundaries: [10, 20, 29, 43, 57, 72],
            components: [
                { type: "Paper 1", max: 110, weight: 30 },
                { type: "Paper 2", max: 110, weight: 40 },
                { type: "Paper 3", max: 55, weight: 20 },
                { type: "IA (Exploration)", max: 20, weight: 20 }
            ]
        }
    },
    "Mathematics AI": {
        SL: {
            boundaries: [10, 21, 32, 48, 63, 79],
            components: [
                { type: "Paper 1", max: 80, weight: 40 },
                { type: "Paper 2", max: 80, weight: 40 },
                { type: "IA (Exploration)", max: 20, weight: 20 }
            ]
        },
        HL: {
            boundaries: [12, 24, 34, 46, 59, 70],
            components: [
                { type: "Paper 1", max: 110, weight: 30 },
                { type: "Paper 2", max: 110, weight: 30 },
                { type: "Paper 3", max: 55, weight: 20 },
                { type: "IA (Exploration)", max: 20, weight: 20 }
            ]
        }
    },
    "Physics": {
        SL: {
            boundaries: [13, 22, 36, 46, 57, 67],
            components: [
                { type: "Paper 1A", max: 44, weight: 20 },
                { type: "Paper 1B", max: 44, weight: 16 },
                { type: "Paper 2", max: 50, weight: 44 },
                { type: "IA (Scientific Investigation)", max: 24, weight: 20 }
            ]
        },
        HL: {
            boundaries: [16, 26, 39, 50, 62, 73],
            components: [
                { type: "Paper 1A", max: 59, weight: 20},
                { type: "Paper 1B", max: 59, weight: 16},
                { type: "Paper 2", max: 90, weight: 44 },
                { type: "IA (Scientific Investigation)", max: 24, weight: 20 }
            ]
        }
    },
    "Chemistry": {
        SL: {
            boundaries: [15, 26, 36, 48, 60, 73],
            components: [
                { type: "Paper 1A", max: 55, weight: 20 },
                { type: "Paper 1B", max: 55, weight: 16 },
                { type: "Paper 2", max: 50, weight: 44 },
                { type: "IA (Scientific Investigation)", max: 24, weight: 20 }
            ]
        },
        HL: {
            boundaries: [15, 25, 39, 52, 63, 75],
            components: [
                { type: "Paper 1A", max: 75, weight: 20 },
                { type: "Paper 1B", max: 75, weight: 16 },
                { type: "Paper 2", max: 90, weight: 44 },
                { type: "IA (Scientific Investigation)", max: 24, weight: 20 }
            ]
        }
    },
    "Biology": {
        SL: {
            boundaries: [14, 26, 38, 51, 64, 77],
            components: [
                { type: "Paper 1A", max: 55, weight: 20 },
                { type: "Paper 1B", max: 55, weight: 16 },
                { type: "Paper 2", max: 50, weight: 44 },
                { type: "IA (Scientific Investigation)", max: 24, weight: 20 }
            ]
        },
        HL: {
            boundaries: [13, 22, 35, 49, 62, 76],
            components: [
                { type: "Paper 1A", max: 74, weight: 20 },
                { type: "Paper 1B", max: 74, weight: 16 },
                { type: "Paper 2", max: 80, weight: 44 },
                { type: "IA (Scientific Investigation)", max: 24, weight: 20 }
            ]
        }
    },
    "ESS": {
        SL: {
            boundaries: [12, 24, 37, 48, 60, 71],
            components: [
                { type: "Paper 1", max: 35, weight: 25 },
                { type: "Paper 2", max: 60, weight: 50 },
                { type: "IA (Individual Investigation)", max: 30, weight: 25 }
            ]
        },
        HL: {
            boundaries: [12, 24, 37, 48, 60, 71],
            components: [
                { type: "Paper 1", max: 35, weight: 30 },
                { type: "Paper 2", max: 60, weight: 50 },
                { type: "IA (Individual Investigation)", max: 30, weight: 20 }
            ]
        }
    },
    "Computer Science": {
        SL: {
            boundaries: [12, 26, 40, 52, 62, 74],
            components: [
                { type: "Paper 1", max: 70, weight: 45 },
                { type: "Paper 2", max: 45, weight: 25 },
                { type: "IA (Solution)", max: 34, weight: 30 }
            ]
        },
        HL: {
            boundaries: [15, 30, 43, 53, 64, 74],
            components: [
                { type: "Paper 1", max: 100, weight: 40 },
                { type: "Paper 2", max: 65, weight: 20 },
                { type: "Paper 3", max: 30, weight: 20 },
                { type: "IA (Solution)", max: 34, weight: 20 }
            ]
        }
    },
    "Design Technology": {
        SL: {
            boundaries: [17, 31, 41, 53, 63, 75],
            components: [
                { type: "Paper 1", max: 20, weight: 30 },
                { type: "Paper 2", max: 20, weight: 30 },
                { type: "IA (Individual Design Project)", max: 34, weight: 40 }
            ]
        },
        HL: {
            boundaries: [15, 28, 38, 48, 60, 72],
            components: [
                { type: "Paper 1", max: 100, weight: 20 },
                { type: "Paper 2", max: 65, weight: 20 },
                { type: "Paper 3", max: 30, weight: 20 },
                { type: "IA (Solution)", max: 34, weight: 40 }
            ]
        }
    },
    "Economics": {
        SL: {
            boundaries: [15, 30, 43, 53, 63, 74],
            components: [
                { type: "Paper 1", max: 25, weight: 30 },
                { type: "Paper 2", max: 40, weight: 40 },
                { type: "Portfolio (IA)", max: 45, weight: 30 }
            ]
        },
        HL: {
            boundaries: [13, 25, 38, 51, 64, 76],
            components: [
                { type: "Paper 1", max: 25, weight: 20 },
                { type: "Paper 2", max: 40, weight: 30 },
                { type: "Paper 3", max: 60, weight: 30 },
                { type: "Portfolio (IA)", max: 45, weight: 20 }
            ]
        }
    },
    "Business Management": {
        SL: {
            boundaries: [16, 30, 44, 56, 70, 82],
            components: [
                { type: "Paper 1", max: 30, weight: 35 },
                { type: "Paper 2", max: 40, weight: 35 },
                { type: "IA (Internal Assessment)", max: 25, weight: 30 }
            ]
        },
        HL: {
            boundaries: [13, 24, 37, 49, 63, 75],
            components: [
                { type: "Paper 1", max: 30, weight: 25 },
                { type: "Paper 2", max: 50, weight: 30 },
                { type: "Paper 3", max: 25, weight: 25 },
                { type: "IA (Internal Assessment)", max: 25, weight: 20 }
            ]
        }
    },
    "English A (Lang & Lit)": {
        SL: {
            boundaries: [12, 24, 37, 51, 66, 80],
            components: [
                { type: "Paper 1", max: 20, weight: 35 },
                { type: "Paper 2", max: 25, weight: 35 },
                { type: "IA (Individual Oral)", max: 40, weight: 30 }
            ]
        },
        HL: {
            boundaries: [12, 25, 40, 54, 68, 81],
            components: [
                { type: "Paper 1", max: 40, weight: 35 },
                { type: "Paper 2", max: 25, weight: 25 },
                { type: "HL Essay", max: 20, weight: 20 },
                { type: "IA (Individual Oral)", max: 40, weight: 20 }
            ]
        }
    },
    "Indonesian A (Lang & Lit)": {
        SL: {
            boundaries: [15, 29, 44, 59, 72, 86],
            components: [
                { type: "Paper 1", max: 20, weight: 35 },
                { type: "Paper 2", max: 25, weight: 35 },
                { type: "IA (Individual Oral)", max: 40, weight: 30 }
            ]
        },
        HL: {
            boundaries: [15, 29, 45, 59, 71, 85],
            components: [
                { type: "Paper 1", max: 40, weight: 35 },
                { type: "Paper 2", max: 25, weight: 25 },
                { type: "HL Essay", max: 20, weight: 20 },
                { type: "IA (Individual Oral)", max: 40, weight: 20 }
            ]
        }
    },
    "English B": {
        SL: {
            boundaries: [13, 25, 39, 54, 70, 85],
            components: [
                { type: "Paper 1", max: 30, weight: 25 },
                { type: "Paper 2: Reading", max: 40, weight: 25 },
                { type: "Paper 2: Listening", max: 25, weight: 25 },
                { type: "IA (Individual Oral)", max: 30, weight: 25 }
            ]
        },
        HL: {
            boundaries: [13, 28, 43, 57, 72, 87],
            components: [
                { type: "Paper 1", max: 30, weight: 25 },
                { type: "Paper 2: Reading", max: 40, weight: 25 },
                { type: "Paper 2: Listening", max: 25, weight: 25 },
                { type: "IA (Individual Oral)", max: 30, weight: 25 }
            ]
        }
    },
    "Indonesian B": {
        SL: {
            boundaries: [11, 24, 37, 53, 69, 85],
            components: [
                { type: "Paper 1", max: 30, weight: 25 },
                { type: "Paper 2: Reading", max: 40, weight: 25 },
                { type: "Paper 2: Listening", max: 25, weight: 25 },
                { type: "IA (Individual Oral)", max: 30, weight: 25 }
            ]
        },
        HL: {
            boundaries: [16, 31, 46, 60, 72, 86],
            components: [
                { type: "Paper 1", max: 30, weight: 25 },
                { type: "Paper 2: Reading", max: 40, weight: 25 },
                { type: "Paper 2: Listening", max: 25, weight: 25 },
                { type: "IA (Individual Oral)", max: 30, weight: 25 }
            ]
        }
    },
    "Custom / Other": {
        SL: {
            boundaries: [15, 30, 45, 60, 70, 80],
            components: [
                { type: "Paper 1", max: 100, weight: 40 },
                { type: "Paper 2", max: 100, weight: 40 },
                { type: "IA (Internal Assessment)", max: 20, weight: 20 }
            ]
        },
        HL: {
            boundaries: [15, 30, 45, 60, 70, 80],
            components: [
                { type: "Paper 1", max: 100, weight: 30 },
                { type: "Paper 2", max: 100, weight: 30 },
                { type: "Paper 3", max: 50, weight: 20 },
                { type: "IA (Internal Assessment)", max: 20, weight: 20 }
            ]
        }
    }
};
