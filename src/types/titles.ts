

enum Titles {
    software='software_dev',
    sec='cybersec',
    ui='ui_design'
}

const title_to_tag:Record<Titles, string> = {
    ['software_dev']: 'Software',
    ['cybersec']: 'Cybersecurity',
    ['ui_design']: 'UI Design'
}

const title_to_role:Record<Titles, string> = {
    ['software_dev']: 'Software Developer',
    ['cybersec']: 'Cybersecurity Student',
    ['ui_design']: 'UI / UX Designer'
}


export {Titles, title_to_role, title_to_tag}