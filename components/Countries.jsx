import React, { use } from 'react';

const Countries = ({countriesPromise}) => {
    const countries = use(countriesPromise);
    console.log(countries);
    return (
        <div>
            <h1>In the Countries</h1>
        </div>
    );
};

export default Countries;