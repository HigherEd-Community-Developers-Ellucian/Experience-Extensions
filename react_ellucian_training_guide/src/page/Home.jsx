import {
    Box,
    Card,
    CardContent,
    CardHeader,
    Chip,
    IconButton,
    makeStyles,
    TextLink,
    Tooltip,
    Typography
} from '@ellucian/react-design-system/core';
import { Check, Copy } from '@ellucian/ds-icons/lib';
import {
    colorBrandNeutral100,
    colorBrandNeutral200,
    spacing20,
    spacing30,
    spacing40,
    spacing50
} from '@ellucian/react-design-system/core/styles/tokens';
import { useEffect, useMemo, useRef, useState } from 'react';
import { usePageControl } from '@ellucian/experience-extension-utils';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { a11yDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { manualChapters } from '../data/manualContent.generated';

const useStyles = makeStyles()({
    page: {
        display: 'grid',
        gridTemplateColumns: 'minmax(220px, 280px) minmax(0, 1fr)',
        gap: spacing50,
        margin: spacing40,
        maxWidth: '1180px',
    },
    nav: {
        alignSelf: 'start',
        borderRight: `1px solid ${colorBrandNeutral200}`,
        display: 'flex',
        flexDirection: 'column',
        gap: spacing20,
        paddingRight: spacing30,
        position: 'sticky',
        top: spacing40,
    },
    navButton: {
        background: 'transparent',
        border: 0,
        borderRadius: '4px',
        cursor: 'pointer',
        lineHeight: 1.35,
        textAlign: 'left',
        width: '100%',
        padding: `${spacing20} ${spacing30}`,
    },
    navLabel: {
        overflowWrap: 'anywhere',
        whiteSpace: 'normal',
    },
    navButtonActive: {
        backgroundColor: colorBrandNeutral100,
        border: `1px solid ${colorBrandNeutral200}`,
    },
    navCategory: {
        marginTop: spacing20,
    },
    content: {
        display: 'flex',
        flexDirection: 'column',
        gap: spacing40,
        minWidth: 0,
    },
    chapterHeader: {
        backgroundColor: colorBrandNeutral100,
        border: `1px solid ${colorBrandNeutral200}`,
        borderRadius: '6px',
        padding: spacing40,
    },
    section: {
        display: 'flex',
        flexDirection: 'column',
        gap: spacing20,
    },
    sourceActions: {
        alignItems: 'center',
        display: 'flex',
        gap: spacing20,
    },
    sourceCard: {
        overflow: 'hidden',
    },
    sourceContent: {
        padding: 0,
        '&:last-child': {
            paddingBottom: 0,
        },
    },
    syntaxHighlighter: {
        fontFamily: 'Consolas, Monaco, "Andale Mono", "Ubuntu Mono", monospace',
        fontSize: '0.875rem',
        lineHeight: 1.5,
        tabSize: 4,
    },
    list: {
        margin: 0,
        paddingLeft: spacing40,
    },
    inlineCode: {
        backgroundColor: colorBrandNeutral100,
        border: `1px solid ${colorBrandNeutral200}`,
        borderRadius: '4px',
        padding: '0 4px',
    },
    placeholder: {
        borderLeft: `4px solid ${colorBrandNeutral200}`,
        paddingLeft: spacing30,
    },
    tableWrap: {
        overflowX: 'auto',
        width: '100%',
    },
    table: {
        borderCollapse: 'collapse',
        minWidth: '520px',
        width: '100%',
    },
    tableCell: {
        border: `1px solid ${colorBrandNeutral200}`,
        padding: spacing20,
        textAlign: 'left',
        verticalAlign: 'top',
    },
    tableHeader: {
        backgroundColor: colorBrandNeutral100,
        fontWeight: 600,
    },
    '@media (max-width: 760px)': {
        page: {
            display: 'flex',
            flexDirection: 'column',
            margin: spacing30,
        },
        nav: {
            borderRight: 0,
            borderBottom: `1px solid ${colorBrandNeutral200}`,
            paddingBottom: spacing30,
            paddingRight: 0,
            position: 'static',
        }
    }
});

const inlinePattern = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;

const languageLabels = {
    js: 'JavaScript',
    jsx: 'JSX',
    powershell: 'PowerShell',
    ps1: 'PowerShell',
    ts: 'TypeScript',
    tsx: 'TSX'
};

const languageAliases = {
    js: 'jsx',
    powershell: 'powershell',
    ps1: 'powershell',
    ts: 'typescript'
};

const getLanguageLabel = (language) => {
    if (!language) {
        return 'Source';
    }

    return languageLabels[language.toLowerCase()] || language;
};

const getSyntaxLanguage = (language) => {
    if (!language) {
        return 'text';
    }

    const normalized = language.toLowerCase();
    return languageAliases[normalized] || normalized;
};

const copyText = async (text) => {
    if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        return;
    }

    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.setAttribute('readonly', '');
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
};

const renderInlineText = (text, classes) => {
    return text.split(inlinePattern).filter(Boolean).map((part, index) => {
        const key = `${part}-${index}`;

        if (part.startsWith('**') && part.endsWith('**')) {
            return <strong key={key}>{part.slice(2, -2)}</strong>;
        }

        if (part.startsWith('`') && part.endsWith('`')) {
            return <code className={classes.inlineCode} key={key}>{part.slice(1, -1)}</code>;
        }

        const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (linkMatch) {
            return (
                <TextLink href={linkMatch[2]} key={key} target="_blank">
                    {linkMatch[1]}
                </TextLink>
            );
        }

        return part;
    });
};

const HomePage = () => {
    const { classes } = useStyles();
    const { setPageTitle } = usePageControl();
    const [selectedSlug, setSelectedSlug] = useState(manualChapters[0].slug);
    const [copiedSourceId, setCopiedSourceId] = useState(null);
    const copyResetTimerRef = useRef();

    useEffect(() => {
        setPageTitle('React and Ellucian Training Guide');
    }, [setPageTitle]);

    useEffect(() => {
        return () => window.clearTimeout(copyResetTimerRef.current);
    }, []);

    const selectedChapter = useMemo(
        () => manualChapters.find((chapter) => chapter.slug === selectedSlug) || manualChapters[0],
        [selectedSlug]
    );
    const chapterGroups = useMemo(() => {
        return manualChapters.reduce((groups, chapter) => {
            const category = chapter.category || 'Chapters';
            return {
                ...groups,
                [category]: [...(groups[category] || []), chapter]
            };
        }, {});
    }, []);

    const handleCopySource = async (sourceId, text) => {
        await copyText(text);
        setCopiedSourceId(sourceId);
        window.clearTimeout(copyResetTimerRef.current);
        copyResetTimerRef.current = window.setTimeout(() => setCopiedSourceId(null), 2000);
    };

    return (
        <main className={classes.page}>
            <nav className={classes.nav} aria-label="Training guide chapters">
                <Typography variant="h2">Contents</Typography>
                {Object.entries(chapterGroups).map(([category, chapters]) => (
                    <section className={classes.navCategory} key={category}>
                        <Typography variant="h3">{category}</Typography>
                        {chapters.map((chapter) => (
                            <button
                                className={`${classes.navButton} ${chapter.slug === selectedSlug ? classes.navButtonActive : ''}`}
                                key={chapter.slug}
                                onClick={() => setSelectedSlug(chapter.slug)}
                                type="button"
                            >
                                <Typography className={classes.navLabel}>{chapter.shortTitle}</Typography>
                            </button>
                        ))}
                    </section>
                ))}
            </nav>
            <article className={classes.content}>
                <header className={classes.chapterHeader}>
                    <Typography variant="h1">{selectedChapter.title}</Typography>
                    <Typography>{selectedChapter.summary}</Typography>
                </header>
                {selectedChapter.blocks.map((block, index) => (
                    <section className={classes.section} key={`${block.type}-${index}`}>
                        {block.type === 'heading' && (
                            <Typography variant={block.level === 2 ? 'h2' : 'h3'}>
                                {block.text}
                            </Typography>
                        )}
                        {block.type === 'paragraph' && (
                            <Typography>{renderInlineText(block.text, classes)}</Typography>
                        )}
                        {block.type === 'quote' && (
                            <div className={classes.placeholder}>
                                <Typography>{renderInlineText(block.text, classes)}</Typography>
                            </div>
                        )}
                        {block.type === 'list' && (
                            <ul className={classes.list}>
                                {block.items.map((item) => (
                                    <li key={item}>
                                        <Typography>{renderInlineText(item, classes)}</Typography>
                                    </li>
                                ))}
                            </ul>
                        )}
                        {block.type === 'orderedList' && (
                            <ol className={classes.list}>
                                {block.items.map((item) => (
                                    <li key={item}>
                                        <Typography>{renderInlineText(item, classes)}</Typography>
                                    </li>
                                ))}
                            </ol>
                        )}
                        {block.type === 'table' && (
                            <div className={classes.tableWrap}>
                                <table className={classes.table}>
                                    <thead>
                                        <tr>
                                            {block.headers.map((header) => (
                                                <th className={`${classes.tableCell} ${classes.tableHeader}`} key={header}>
                                                    <Typography>{renderInlineText(header, classes)}</Typography>
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {block.rows.map((row, rowIndex) => (
                                            <tr key={`${block.headers.join('-')}-${rowIndex}`}>
                                                {row.map((cell, cellIndex) => (
                                                    <td className={classes.tableCell} key={`${cell}-${cellIndex}`}>
                                                        <Typography>{renderInlineText(cell, classes)}</Typography>
                                                    </td>
                                                ))}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                        {block.type === 'code' && (
                            <Card className={classes.sourceCard}>
                                <CardHeader
                                    action={(
                                        <Box className={classes.sourceActions}>
                                            <Chip label={getLanguageLabel(block.language)} size="small" />
                                            <Tooltip title={copiedSourceId === `${selectedChapter.slug}-${index}` ? 'Copied' : 'Copy source'}>
                                                <IconButton
                                                    aria-label="Copy source"
                                                    onClick={() => handleCopySource(`${selectedChapter.slug}-${index}`, block.text)}
                                                >
                                                    {copiedSourceId === `${selectedChapter.slug}-${index}` ? <Check /> : <Copy />}
                                                </IconButton>
                                            </Tooltip>
                                        </Box>
                                    )}
                                    title="Source"
                                />
                                <CardContent className={classes.sourceContent}>
                                    <SyntaxHighlighter
                                        className={classes.syntaxHighlighter}
                                        codeTagProps={{
                                            className: `language-${getSyntaxLanguage(block.language)}`
                                        }}
                                        customStyle={{
                                            background: '#2b2b2b',
                                            borderRadius: '0.3em',
                                            color: '#f8f8f2',
                                            margin: '0.5em 0',
                                            padding: '1em'
                                        }}
                                        language={getSyntaxLanguage(block.language)}
                                        style={a11yDark}
                                        tabIndex={0}
                                    >
                                        {block.text}
                                    </SyntaxHighlighter>
                                </CardContent>
                            </Card>
                        )}
                    </section>
                ))}
            </article>
        </main>
    );
};

export default HomePage;
