import SectionTitle from "@/Components/Common/SectionTitle";
import { toFa } from "@/lib/format";

// Cart heading with the total item count.
const CartTitle = ({ productsLength = 0 }) => (
  <SectionTitle
    text="سبد خرید"
    description={`${toFa(productsLength)} کالا در سبد شما؛ سبد روی همین دستگاه ذخیره می‌شود`}
  />
);

export default CartTitle;
