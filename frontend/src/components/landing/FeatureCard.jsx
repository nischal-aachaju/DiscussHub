import Card from "../ui/Card";
export default function FeatureCard({ number, title, description }) {
return (
<Card>
<div className="flex items-center justify-center w-10 h-10 font-bold rounded-lg bg-brand-100 text-brand-700">
{number}
</div>
<h3 className="mt-4 text-lg font-semibold text-slate-900">{title}</h3>
<p className="mt-2 text-slate-600">{description}</p>
</Card>
);
}