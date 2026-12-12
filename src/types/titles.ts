

enum Titles {
    ui='ui_design',
    sec='cybersec',
    software='software_dev'
}

const title_to_tag:Record<Titles, string> = {
    ['ui_design']: 'UI Design',
    ['cybersec']: 'Cybersecurity',
    ['software_dev']: 'Software'
}

const title_to_role:Record<Titles, string> = {
    ['ui_design']: 'UI / UX Designer',
    ['cybersec']: 'Cybersecurity Student',
    ['software_dev']: 'Software Developer'
}


export {Titles, title_to_role, title_to_tag}