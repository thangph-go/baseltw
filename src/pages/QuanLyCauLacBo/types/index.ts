export interface Club {
  id: string;
  avatar: string;          
  name: string;
  foundedDate: string;   
  description: string;    
  president: string;   
  isActive: boolean;      
  createdAt: string;
  updatedAt: string;
}

export type RegistrationStatus = 'Pending' | 'Approved' | 'Rejected';
export type Gender = 'Male' | 'Female' | 'Other';

export interface Registration {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  gender: Gender;
  address: string;
  skills: string;    
  clubId: string;
  reason: string;        
  status: RegistrationStatus;
  rejectNote: string;     
  history: ActionHistory[]; 
  createdAt: string;
  updatedAt: string;
}

export interface ActionHistory {
  id: string;
  action: 'Approved' | 'Rejected' | 'Pending' | 'Updated' | 'Created';
  performedBy: string;    
  performedAt: string;    
  note: string;          
}