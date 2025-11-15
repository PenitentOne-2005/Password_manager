export interface FormValues {
  service: string;
  password: string;
}

export interface FormProps {
  loading: boolean;
  onSubmit: (data: FormValues) => void;
  setShowModal: (show: boolean) => void;
}
