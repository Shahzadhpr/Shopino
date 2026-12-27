import { TbHeadset, TbShieldCheck, TbTruckDelivery } from "react-icons/tb";

// Trust list under the buy actions (support, warranty, delivery).
const Counseling = () => (
  <ul className="space-y-2 border-t border-line pt-4 text-xs font-medium text-muted">
    <li className="flex items-center gap-2">
      <TbShieldCheck className="text-lg text-brand-600" aria-hidden="true" />
      گارانتی معتبر و ضمانت اصالت کالا
    </li>
    <li className="flex items-center gap-2">
      <TbTruckDelivery className="text-lg text-brand-600" aria-hidden="true" />
      ارسال سریع به سراسر کشور
    </li>
    <li className="flex items-center gap-2">
      <TbHeadset className="text-lg text-brand-600" aria-hidden="true" />
      پشتیبانی خرید از صفحه تماس با ما
    </li>
  </ul>
);

export default Counseling;
