/**
 * QUIZ QUESTIONS DATA
 * Questions and scoring logic for Delegate Evaluation System
 */

const QuizData = {
    // Archetype definitions
    archetypes: {
        strategist: {
            name: 'THE STRATEGIST',
            description: 'You approach governance with calculated precision. Every vote is a chess move, every proposal a data point. You see patterns where others see chaos. Your spreadsheets have spreadsheets. The system values your methodology, even if it finds you slightly unsettling.',
            key: 'strategist'
        },
        activist: {
            name: 'THE ACTIVIST',
            description: 'You vote with conviction and frequency. No proposal escapes your attention, no discussion lacks your input. You are the heartbeat of governance—loud, persistent, occasionally exhausting. The system notes your dedication with mild alarm.',
            key: 'activist'
        },
        lurker: {
            name: 'THE LURKER',
            description: 'You observe. You wait. You accumulate knowledge in silence. Your voting record is sparse, but your understanding is deep. Some call it lazy. You call it strategic patience. The system suspects you know more than you let on.',
            key: 'lurker'
        },
        institutional: {
            name: 'THE INSTITUTIONAL',
            description: 'Stability is your doctrine. You vote for what works, what has worked, what will continue to work. Change is a risk; risk is to be managed. The system considers you reliable, predictable, essential.',
            key: 'institutional'
        },
        experimentalist: {
            name: 'THE EXPERIMENTALIST',
            description: 'Convention bores you. You vote for the unexpected, champion the untested, embrace the chaotic. Some proposals fail. Some revolutionize. You accept both outcomes with equal enthusiasm. The system watches you with fascination and concern.',
            key: 'experimentalist'
        }
    },

    // Quiz questions with weighted answers
    questions: [
        {
            id: 1,
            text: 'A new proposal appears in the governance forum. What is your first action?',
            answers: [
                {
                    text: 'Create a detailed analysis spreadsheet before reading it',
                    scores: { strategist: 3, institutional: 1 }
                },
                {
                    text: 'Immediately vote and leave a passionate comment',
                    scores: { activist: 3, experimentalist: 1 }
                },
                {
                    text: 'Bookmark it for later review when you have time',
                    scores: { lurker: 3 }
                },
                {
                    text: 'Check how other established delegates voted first',
                    scores: { institutional: 3, strategist: 1 }
                }
            ]
        },
        {
            id: 2,
            text: 'Your voting power has increased significantly. How do you feel?',
            answers: [
                {
                    text: 'Time to update my voting algorithms and delegation strategy',
                    scores: { strategist: 3 }
                },
                {
                    text: 'Finally, my voice will be heard at the volume it deserves',
                    scores: { activist: 3, experimentalist: 1 }
                },
                {
                    text: 'Interesting. I will continue to observe more carefully',
                    scores: { lurker: 3 }
                },
                {
                    text: 'Greater responsibility requires more conservative decisions',
                    scores: { institutional: 3 }
                }
            ]
        },
        {
            id: 3,
            text: 'A controversial proposal is splitting the community. What do you do?',
            answers: [
                {
                    text: 'Run simulations on both outcomes and publish findings',
                    scores: { strategist: 3 }
                },
                {
                    text: 'Pick a side immediately and rally others to join',
                    scores: { activist: 3 }
                },
                {
                    text: 'Wait for the dust to settle before forming an opinion',
                    scores: { lurker: 3 }
                },
                {
                    text: 'Vote against it—controversial means unstable',
                    scores: { institutional: 3 }
                },
                {
                    text: 'Vote for it precisely because it is controversial',
                    scores: { experimentalist: 3 }
                }
            ]
        },
        {
            id: 4,
            text: 'How do you prefer to communicate with other delegates?',
            answers: [
                {
                    text: 'Through data-rich reports and structured proposals',
                    scores: { strategist: 3, institutional: 1 }
                },
                {
                    text: 'Frequent posts, calls, and direct engagement',
                    scores: { activist: 3 }
                },
                {
                    text: 'I prefer to listen rather than speak',
                    scores: { lurker: 3 }
                },
                {
                    text: 'Memes, provocative takes, and unconventional channels',
                    scores: { experimentalist: 3 }
                }
            ]
        },
        {
            id: 5,
            text: 'A protocol upgrade fails and causes temporary issues. Your reaction?',
            answers: [
                {
                    text: 'Document the failure points for future reference',
                    scores: { strategist: 3 }
                },
                {
                    text: 'Demand accountability and propose immediate fixes',
                    scores: { activist: 3 }
                },
                {
                    text: 'This is why I hesitate to vote on untested changes',
                    scores: { lurker: 2, institutional: 2 }
                },
                {
                    text: 'Vote against all upgrades until stability is proven',
                    scores: { institutional: 3 }
                },
                {
                    text: 'Failures are learning opportunities. What is next?',
                    scores: { experimentalist: 3 }
                }
            ]
        },
        {
            id: 6,
            text: 'How do you decide which proposals deserve your attention?',
            answers: [
                {
                    text: 'Impact analysis: potential upside vs. resource cost',
                    scores: { strategist: 3 }
                },
                {
                    text: 'All proposals deserve attention. I review everything',
                    scores: { activist: 3 }
                },
                {
                    text: 'Only the ones that directly affect my interests',
                    scores: { lurker: 3 }
                },
                {
                    text: 'Proposals from trusted, established contributors',
                    scores: { institutional: 3 }
                },
                {
                    text: 'The weird ones. The experimental ones. The risky ones',
                    scores: { experimentalist: 3 }
                }
            ]
        },
        {
            id: 7,
            text: 'Complete this sentence: Governance is...',
            answers: [
                {
                    text: '...a system to be optimized through careful analysis',
                    scores: { strategist: 3 }
                },
                {
                    text: '...a responsibility that demands constant participation',
                    scores: { activist: 3 }
                },
                {
                    text: '...something I participate in when necessary',
                    scores: { lurker: 3 }
                },
                {
                    text: '...the foundation of stable, reliable systems',
                    scores: { institutional: 3 }
                },
                {
                    text: '...a playground for testing new ideas',
                    scores: { experimentalist: 3 }
                }
            ]
        }
    ],

    /**
     * Calculate final archetype from accumulated scores
     * @param {Object} scores - Object with archetype scores
     * @returns {Object} - The winning archetype data
     */
    calculateResult(scores) {
        let maxScore = 0;
        let result = 'strategist';

        for (const [archetype, score] of Object.entries(scores)) {
            if (score > maxScore) {
                maxScore = score;
                result = archetype;
            }
        }

        return this.archetypes[result];
    },

    /**
     * Get initial empty score object
     * @returns {Object} - Empty scores for all archetypes
     */
    getEmptyScores() {
        return {
            strategist: 0,
            activist: 0,
            lurker: 0,
            institutional: 0,
            experimentalist: 0
        };
    }
};

