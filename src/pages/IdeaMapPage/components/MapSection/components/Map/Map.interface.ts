export interface MapItem {
    uuid: string;
    color: string;
    lat: number;
    lng: number;
    title: string;
    description: string;
    likes: number;
}

export interface MapProps {
    items: MapItem[];
}
