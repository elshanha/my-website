export interface Certification {
    name: string;
    acronym: string;
    issuer: string;
    logoUrl: string;
    certUrl: string;
}

export const certifications: Certification[] = [
    {
        name: "Red Hat Certified System Administrator",
        acronym: "RHCSA",
        issuer: "Red Hat",
        logoUrl: "/logos/rhcsa-badge.png",
        certUrl: "/rhcsa-cert.pdf",
    },
    {
        name: "Certified Kubernetes Administrator",
        acronym: "CKA",
        issuer: "The Linux Foundation",
        logoUrl: "/logos/cka-badge.png",
        certUrl: "/cka-cert.pdf",
    },
    {
        name: "Certified Kubernetes Application Developer",
        acronym: "CKAD",
        issuer: "The Linux Foundation",
        logoUrl: "/logos/ckad-badge.png",
        certUrl: "/ckad-cert.pdf",
    },
];