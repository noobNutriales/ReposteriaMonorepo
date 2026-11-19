export interface Billboard {
    id: string;
    label: string;
    imageUrl: string;
}

export interface LandingData {
    sections: Sections[];
    categories: Category[];
    products: Product[];
}

export interface Municipio {
    id: string;
    name: string;
    departamentoId: string;
}

export interface DepartamentoWithMunicipios {
    id: string;
    name: string;
    municipios: Municipio[];
}

export interface Category {
    id: string;
    name: string;
    order: number;
    billboard: Billboard;
    isFeatured: boolean;
}

export interface Sections {
    id: string;
    key: string;
    order: number;
    title: string;
    subtitle: string;
    isActive: boolean;
}

export interface Escluciones {
    id: string;
    razon: string;
    product: string;
    orderItem: string;
}


export interface Product {
    id: string;
    name: string;
    description: string;
    price: string;
    order: number
    images: Image[];
    category: Category;
    size: Size;
    color: Color;
    isFeatured: boolean;
}

export interface Size {
    id: string;
    name: string;
    value: string;
}

export interface Color {
    id: string;
    name: string;
    value: string;
}

export interface Image {
    id: string;
    url: string;
}

export interface OrderExclusion {
    id: string;
    orderItemId: string;
    reason: string;
    createdAt: string;
}

export interface OrderProductSummary {
    id: string;
    name: string;
    categoryId: string;
    sizeId: string;
    price: string;
    description: string;
    order: number;
    isFeatured: boolean;
    isArchived: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface OrderHistoryItem {
    id: string;
    orderId: string;
    productId: string;
    quantity: number;
    price: string; // Precio congelado al momento de comprar
    createdAt: string;
    product: OrderProductSummary | null;
    exclusiones: OrderExclusion[];
}

export interface OrderHistoryState {
    id: string;
    nombre: string;
    esFinal: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface UserOrderHistory {
    id: string;
    userId: string;
    estadoPedidoId: string;
    isPaid: boolean;
    phone: string;
    addressAlias: string;
    addressStreet: string;
    addressDetails: string | null;
    municipioName: string;
    createdAt: string;
    updatedAt: string;
    estadoPedido: OrderHistoryState | null;
    orderItems: OrderHistoryItem[];
}

// Tipado de la respuesta completa del endpoint GET /api/v1/orders/my-orders
export interface MyOrdersResponse {
    ordersHistory: UserOrderHistory[];
}

export interface UserAddressMunicipio {
    id: string;
    name: string;
    departamentoId: string;
    createdAt: string;
    updatedAt: string;
}

export interface UserAddress {
    id: string;
    alias: string;
    userId: string;
    municipioId: string;
    street: string;
    details: string | null;
    isDefault: boolean;
    createdAt: string;
    updatedAt: string;
    municipio: UserAddressMunicipio | null;
}