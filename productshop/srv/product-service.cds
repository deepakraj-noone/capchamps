using {sap.cap.productshop as ps} from '../db/schema';


service productshop{
    entity Product as projection on ps.Product; 
    entity Supplier as projection on ps.Supplier;
}