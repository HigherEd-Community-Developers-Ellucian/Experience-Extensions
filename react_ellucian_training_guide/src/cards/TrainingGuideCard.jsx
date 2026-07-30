import { makeStyles, Typography } from '@ellucian/react-design-system/core';
import {
    spacing20,
    spacing30,
    spacing40
} from '@ellucian/react-design-system/core/styles/tokens';
import { manualChapters } from '../data/manualContent.generated';

const useStyles = makeStyles()({
    card: {
        display: 'flex',
        flexDirection: 'column',
        gap: spacing30,
        margin: `0 ${spacing40} ${spacing30}`,
    },
    list: {
        display: 'flex',
        flexDirection: 'column',
        gap: spacing20,
        margin: 0,
        paddingLeft: spacing40,
    },
});

const TrainingGuideCard = () => {
    const { classes } = useStyles();
    const featuredChapters = manualChapters.slice(0, 5);

    return (
        <section className={classes.card} aria-labelledby="training-guide-card-title">
            <Typography id="training-guide-card-title" variant="h2">
                React and Ellucian Training Guide
            </Typography>
            <Typography>
                Use this card as the table of contents. Open the page for the full training manual, exercises, templates, and project workflow.
            </Typography>
            <ol className={classes.list}>
                {featuredChapters.map((chapter) => (
                    <li key={chapter.slug}>
                        <Typography>{chapter.title}</Typography>
                    </li>
                ))}
            </ol>
            <Typography>
                Select the card to open the full page.
            </Typography>
        </section>
    );
};

export default TrainingGuideCard;
