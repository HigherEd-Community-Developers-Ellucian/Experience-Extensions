const notifications = [
    { id: 1, title: 'Submit timesheet', audience: 'employee', read: false },
    { id: 2, title: 'Registration opens', audience: 'student', read: true },
    { id: 3, title: 'Benefits deadline', audience: 'employee', read: false },
    { id: 4, title: 'Financial aid document missing', audience: 'student', read: false }
];

export function unreadTitlesForAudience(items, audience) {
    return items
        .filter((item) => item.audience === audience)
        .filter((item) => !item.read)
        .map((item) => item.title);
}

export function summarizeNotifications(items) {
    return items.reduce((summary, item) => {
        const current = summary[item.audience] ?? { total: 0, unread: 0 };
        return {
            ...summary,
            [item.audience]: {
                total: current.total + 1,
                unread: current.unread + (item.read ? 0 : 1)
            }
        };
    }, {});
}

console.log(unreadTitlesForAudience(notifications, 'student'));
console.log(summarizeNotifications(notifications));
