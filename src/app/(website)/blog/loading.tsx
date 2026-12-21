import s from "@/components/public.module.css";
export default function BlogLoading() {
  return (
    <div className={s.loading} role="status">
      Memuat artikel…
    </div>
  );
}
