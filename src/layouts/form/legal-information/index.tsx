import { Button, Form, Input, type FormProps } from 'antd';
import queryString from 'query-string';
import { useLocation, useNavigate } from 'react-router-dom';
import { kVendorFormTab } from '../form.consts';
import { useFormStore, type LegalInformationData } from '../../../stores/form';
import { useEffect, type FC } from 'react';
import type { VendorProfileType } from '../../../types/vendor/data';

type LegalInformationFormProps = {
  isLoading?: boolean;
  onFinish?: (value: VendorProfileType) => Promise<unknown>;
};

export const LegalInformationForm: FC<LegalInformationFormProps> = ({
  isLoading,
  onFinish,
}) => {
  const [form] = Form.useForm();
  const nav = useNavigate();
  const loc = useLocation();

  const handleBack = () => {
    nav({
      pathname: loc.pathname,
      search: queryString.stringify({
        tab: kVendorFormTab.contactPerson,
      }),
    });
  };

  const { data, setData } = useFormStore();

  const handleSubmit: FormProps<LegalInformationData>['onFinish'] = (v) => {
    const payload = {
      ...data,
      ...v,
    };
    setData(payload);

    onFinish?.(payload as VendorProfileType);
  };

  useEffect(() => {
    form.setFieldsValue({
      legal_siup_number: data?.legal_siup_number,
      legal_npwp_number: data?.legal_npwp_number,
    });
  }, [data?.legal_siup_number, data?.legal_npwp_number, form]);

  return (
    <>
      <div className="mb-12 mt-6">
        <h1 className="text-[21px] text-center">Legal Information</h1>
        <p className="text-[8px] text-center font-zzz_system text-nicole-pink">
          Legal Information
        </p>
      </div>

      <Form
        className="max-w-xl !mx-auto"
        form={form}
        onFinish={handleSubmit}
        layout="vertical"
        requiredMark="optional">
        <Form.Item label="SIUP Number" name="legal_siup_number">
          <Input placeholder="e.g.: 510/07.01/03.2025/00123" />
        </Form.Item>
        <Form.Item label="NPWP Number" name="legal_npwp_number">
          <Input placeholder="e.g.: 12.345.678.9-012.000" />
        </Form.Item>

        <div className="flex items-center gap-4 justify-end">
          <Button
            className="max-w-32 w-full"
            htmlType="button"
            onClick={handleBack}
            type="default"
            disabled={isLoading}>
            Back
          </Button>
          <Button
            className="max-w-32 w-full"
            htmlType="submit"
            type="primary"
            loading={isLoading}>
            Finish
          </Button>
        </div>
      </Form>
    </>
  );
};
