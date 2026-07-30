module.exports = {
    name: 'ReactEllucianTrainingGuide',
    publisher: 'Institution',
    cards: [{
        type: 'ReactEllucianTrainingGuideCard',
        source: './src/cards/TrainingGuideCard',
        title: 'React and Ellucian Training Guide',
        displayCardType: 'Training Guide Index',
        description: 'Index card for a self-paced React and Ellucian Experience training manual.',
        pageRoute: {
            route: '/',
            excludeClickSelectors: ['a']
        }
    }],
    page: {
        source: './src/page/router.jsx',
        applyCardRoles: true
    }
};
