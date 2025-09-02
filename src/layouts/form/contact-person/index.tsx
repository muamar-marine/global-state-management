import { Button, Form, Input, type FormProps } from 'antd';

import { requiredRules } from '../../../utils/validators';
import { useFormStore, type ContactPersonData } from '../../../stores/form';
import { useLocation, useNavigate } from 'react-router-dom';
import queryString from 'query-string';
import { kVendorFormTab } from '../form.consts';
import { useEffect } from 'react';

export const ContactPersonForm = () => {
  const [form] = Form.useForm();
  const nav = useNavigate();
  const loc = useLocation();

  const handleBack = () => {
    nav({
      pathname: loc.pathname,
      search: queryString.stringify({
        tab: kVendorFormTab.vendorInformation,
      }),
    });
  };

  const { data, setData } = useFormStore();

  const handleSubmit: FormProps<ContactPersonData>['onFinish'] = (v) => {
    setData({
      ...data,
      ...v,
      contact_person_phone: v.contact_person_phone
        ? `+62${v.contact_person_phone}`
        : '',
    });

    nav({
      pathname: loc.pathname,
      search: queryString.stringify({
        tab: kVendorFormTab.legalInformation,
      }),
    });
  };

  useEffect(() => {
    form.setFieldsValue({
      contact_person_name: data?.contact_person_name,
      contact_person_email: data?.contact_person_email,
      contact_person_phone: data?.contact_person_phone
        ? data?.contact_person_phone.replace('+62', '')
        : undefined,
    });
  }, [
    data?.contact_person_name,
    data?.contact_person_email,
    data?.contact_person_phone,

    form,
  ]);

  return (
    <>
      <div className="mb-12 mt-6">
        <h1 className="text-[21px] text-center">Contact Person</h1>
        <p className="text-[8px] text-center font-zzz_system text-nicole-pink">
          Contact Person
        </p>
      </div>

      <Form<ContactPersonData>
        className="max-w-xl !mx-auto"
        form={form}
        onFinish={handleSubmit}
        layout="vertical"
        requiredMark="optional">
        <Form.Item
          label="Name"
          name="contact_person_name"
          required
          rules={[requiredRules]}>
          <Input placeholder="e.g.: Alice" />
        </Form.Item>

        <Form.Item label="Email" name="contact_person_email">
          <Input placeholder="e.g.: alice@hexenzirkel.co" />
        </Form.Item>

        <Form.Item
          label="Phone Number"
          name="contact_person_phone"
          required
          rules={[requiredRules]}>
          <Input placeholder="e.g.: 8123123123" addonBefore="+62" />
        </Form.Item>

        <div className="flex items-center gap-4 justify-end">
          <Button
            className="max-w-32 w-full"
            htmlType="button"
            onClick={handleBack}
            type="default">
            Back
          </Button>
          <Button className="max-w-32 w-full" htmlType="submit" type="primary">
            Next
          </Button>
        </div>
      </Form>
    </>
  );
};
