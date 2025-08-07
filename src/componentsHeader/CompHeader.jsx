import './header.css';

// TODO: agregar una imagen fuera del header
export function CompImg({ imgName, classImg = ""}) {
    return (
        <div className= "header-container-img">
            <img  className= {`${classImg}`} src={new URL(`../assets/${imgName}`, import.meta.url).href} alt="Logo" />
        </div>
    );
}

// TODO: agregar imagen dentro del header

export function CompHeader({ showImg = false, imgName, classImg = ""}) {

    return (
        <header className="header-container">
            <div className="header-container-buttons">
                <button className="header-container-btn1">user</button>
                <button className="header-container-btn2">sing up</button>
            </div>
            {showImg && <CompImg imgName={imgName} classImg={classImg} />}
        </header>
    );
}