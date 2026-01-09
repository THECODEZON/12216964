// Simple keyword-based AI service
// In a real app, this would call OpenAI API

const classifyTicket = async (title, description) => {
    const text = (title + " " + description).toLowerCase();

    let category = 'Other';
    let priority = 'Medium';

    // Category Logic
    if (text.includes('wifi') || text.includes('internet') || text.includes('network') || text.includes('connection')) {
        category = 'Network';
    } else if (text.includes('software') || text.includes('install') || text.includes('update') || text.includes('bug')) {
        category = 'Software';
    } else if (text.includes('laptop') || text.includes('mouse') || text.includes('keyboard') || text.includes('monitor') || text.includes('hardware')) {
        category = 'Hardware';
    } else if (text.includes('access') || text.includes('login') || text.includes('password') || text.includes('permission')) {
        category = 'Access';
    }

    // Priority Logic
    if (text.includes('urgent') || text.includes('immediately') || text.includes('critical') || text.includes('down')) {
        priority = 'High';
    } else if (text.includes('slow') || text.includes('glitch') || text.includes('sometimes')) {
        priority = 'Medium';
    } else {
        priority = 'Low';
    }

    return { category, priority };
};

module.exports = { classifyTicket };
