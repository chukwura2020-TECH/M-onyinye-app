export type ServiceType =
    | "restaurant"
    | "events"
    | "catering"
    | "private_dining"
    | "outdoor_catering";

export type ReservationStatus = "pending" | "confirmed" | "cancelled";
export type UserRole = "admin" | "staff" | "customer";
export type GalleryCategory = "general" | "food" | "events" | "ambiance" | "team";

export interface Profile {
    id: string;
    role: UserRole;
    full_name: string | null;
    avatar_url: string | null;
    created_at: string;
    updated_at: string;
}

export interface Reservation {
    id: string;
    name: string;
    email: string;
    phone: string;
    date: string;
    time: string;
    guests: number;
    service: ServiceType;
    special_requests: string | null;
    status: ReservationStatus;
    confirmation_sent: boolean;
    created_at: string;
    updated_at: string;
}

export interface BlogPost {
    id: string;
    title: string;
    slug: string;
    excerpt: string | null;
    content: string | null;
    cover_image: string | null;
    published: boolean;
    author_id: string | null;
    created_at: string;
    updated_at: string;
}

export interface GalleryImage {
    id: string;
    url: string;
    caption: string | null;
    category: GalleryCategory;
    sort_order: number;
    created_at: string;
}

export interface NavLink {
    href: string;
    label: string;
}

export interface ServiceCard {
    icon: string;
    title: string;
    description: string;
    href: string;
}

export interface Testimonial {
    name: string;
    role: string;
    content: string;
    rating: number;
    image?: string;
}
