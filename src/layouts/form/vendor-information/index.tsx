import { Button, Form, Input, Select, type FormProps } from 'antd';
import { kVendorStatus, kVendorType } from '../../../constants/vendor.consts';
import { requiredRules } from '../../../utils/validators';
import { useFormStore, type VendorInformationData } from '../../../stores/form';
import { useLocation, useNavigate } from 'react-router-dom';
import queryString from 'query-string';
import { kVendorFormTab } from '../form.consts';
import { useEffect, type FC } from 'react';

type VendorInformationFormProps = {
  isLoading?: boolean;
};

export const VendorInformationForm: FC<VendorInformationFormProps> = ({
  isLoading,
}) => {
  const [form] = Form.useForm();

  const { setData, data } = useFormStore();

  const nav = useNavigate();
  const loc = useLocation();

  const handleSubmit: FormProps<VendorInformationData>['onFinish'] = (v) => {
    setData({ ...data, ...v });
    nav({
      pathname: loc.pathname,
      search: queryString.stringify({
        tab: kVendorFormTab.contactPerson,
      }),
    });
  };

  useEffect(() => {
    form.setFieldsValue({
      name: data?.name,
      status: data?.status,
      type: data?.type,
      address: data?.address,
      coverage_area: data?.coverage_area,
    });
  }, [
    data?.address,
    data?.coverage_area,
    data?.name,
    data?.status,
    data?.type,
    form,
  ]);

  return (
    <>
      <div className="mb-12 mt-6">
        <h1 className="text-[21px] text-center">Vendor Information</h1>
        <p className="text-[8px] text-center font-zzz_system text-nicole-pink">
          Vendor Information
        </p>
      </div>

      <Form<VendorInformationData>
        disabled={isLoading}
        className="max-w-xl !mx-auto"
        form={form}
        onFinish={handleSubmit}
        layout="vertical"
        requiredMark="optional">
        <Form.Item label="Name" name="name" required rules={[requiredRules]}>
          <Input placeholder="e.g.: Hexenzirkel Co." />
        </Form.Item>
        <Form.Item
          label="Status"
          name="status"
          required
          rules={[requiredRules]}>
          <Select
            placeholder="e.g.: Active"
            allowClear
            options={Object.entries(kVendorStatus).map(([value, label]) => ({
              value,
              label,
            }))}
          />
        </Form.Item>
        <Form.Item label="Type" name="type" required rules={[requiredRules]}>
          <Select
            placeholder="e.g.: Agency"
            allowClear
            options={Object.entries(kVendorType).map(([value, label]) => ({
              value,
              label,
            }))}
          />
        </Form.Item>
        <Form.Item
          label="Address"
          name="address"
          required
          rules={[requiredRules]}>
          <Input.TextArea placeholder="e.g.: Moonlight Promenade, No. 7, Starfell Vale District, Mondstadt 1107, Teyvat" />
        </Form.Item>
        <Form.Item label="Coverage Area" name="coverage_area">
          <Input placeholder="e.g.: Teyvat" />
        </Form.Item>

        <div className="flex items-center gap-4 justify-end">
          {/* <Button className="max-w-32 w-full" htmlType="submit" type="default">
            Back
          </Button> */}
          <Button className="max-w-32 w-full" htmlType="submit" type="primary">
            Next
          </Button>
        </div>
      </Form>
    </>
  );
};
