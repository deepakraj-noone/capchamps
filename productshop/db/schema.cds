namespace sap.cap.productshop;

entity Product
{
    key ID : Integer;
    name : String;
    stock : Integer;
    price : Integer;
    category : Integer;
}

entity Supplier
{
    key ID : String;
    name : String(100);
    city : String(150);
    phone : String(100);
}
