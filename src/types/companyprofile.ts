type CompanyProfile = {
    id?: number;
    company_name: string;
    legal_form: string;
    employee_count: number;
    revenue: number;
    balance_sum: number;
    sites: string;
    industry: string;
    products_services: string;
    supply_chain: string;
    certifications: string;
    awards: string;
    contact_information: string;
}

type DeleteResponse = {
    message: string;
}