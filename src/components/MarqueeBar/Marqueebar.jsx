import './Marqueebar.css';

const brands = [
    'Honda',
    'Hyundai',
    'Kia',
    'Ford',
    'BMW',
    'Mercedes-Benz',
    'Lexus',
    'Mitsubishi',
    'Audi',
];

const BrandLap = ({ duplicate = false }) => (
    <div className="brand-lap" aria-hidden={duplicate}>
        {brands.map((brand) => (
            <span className="brand-card" key={`${duplicate ? 'copy-' : ''}${brand}`}>
                {brand}
            </span>
        ))}
    </div>
);

function MarqueeBar() {
    return (
        <section className="brands-section section" id="brands" aria-labelledby="brands-heading">
            <div className="container brands-heading">
                <span className="brands-eyebrow">Vehicle key enquiries</span>
                <h2 id="brands-heading" className="section-title">Popular <span>Car Brands</span></h2>
                <p>Ask us about key compatibility for your vehicle make and model.</p>
            </div>
            <div className="marquee-window" tabIndex={0} aria-label="Popular car brands. Focus or hover to pause the animation.">
                <div className="marquee-track">
                    <BrandLap />
                    <BrandLap duplicate />
                </div>
            </div>
        </section>
    );
}

export default MarqueeBar;
