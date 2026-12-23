const profiles = [
    {
        id: 1,
        name: "Zhanna",
        email: "zhanna@gmail.com",
        title: "Frontend Developer",
        biography: "Second-year IT student"
    },
    {
        id: 2,
        name: "Aisara",
        email: "aisara@gmail.com",
        title: "Web Developer",
        biography: "Interested in web development"
    }
];

class Profile {
    static getAllProfiles() {
        return profiles;
    }

    static getProfileById(id) {
        return profiles.find(profile => profile.id === Number(id));
    }

    static createProfile(data) {
        const newProfile = {
            id: profiles.length > 0
                ? Math.max(...profiles.map(p => p.id)) + 1
                : 1,
            ...data
        };

        profiles.push(newProfile);
        return newProfile;
    }

    static updateProfile(id, data) {
        const profile = this.getProfileById(id);

        if (!profile) {
            return null;
        }

        Object.assign(profile, data);
        return profile;
    }

    static deleteProfile(id) {
        const index = profiles.findIndex(
            profile => profile.id === Number(id)
        );

        if (index === -1) {
            return null;
        }

        return profiles.splice(index, 1)[0];
    }
}

module.exports = Profile;
