import { useState } from 'react';
import orderImg from '../../../assets/category/vegetable menu.jpg'
import Cover from '../../../Shared/Cover/Cover';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import useMenu from '../../../hooks/useMenu';
import { Helmet } from 'react-helmet-async';
import OrderTab from '../OrderTab/OrderTab';
import { useParams } from 'react-router-dom';
const Order = () => {
    const categories =['vegetable','fruit', 'fish', 'meat','spice'];
    const {category} = useParams();
    const initialIndex= categories.indexOf(category);
    console.log(initialIndex);
    const [tabIndex, setTabIndex] = useState(initialIndex);
    const [menu] = useMenu();
    const vegetable = menu.filter(item=> item.category === 'vegetable');
    const fruit = menu.filter(item=> item.category === 'fruit');
    const offer = menu.filter(item=> item.category === 'offer');
    const fish = menu.filter(item=> item.category === 'fish');
    const meat = menu.filter(item=> item.category === 'meat');
    const spice = menu.filter(item=> item.category === 'spice');
    return (
        <div>
            <Helmet>
                <title>village market | order food </title>
                
            </Helmet>
            <Cover img={orderImg} title={"food order"}></Cover>
           <div className='text-center py-8'>
             <Tabs selectedIndex={tabIndex} onSelect={(index) => setTabIndex(index)}>
                <TabList>
                    <Tab>Vegetable</Tab>
                    <Tab>Fruit</Tab>
                    <Tab>Fish</Tab>
                    <Tab>Meat</Tab>
                    <Tab>Spice</Tab>
                </TabList>
                <TabPanel>
                    <OrderTab items={vegetable}></OrderTab>
                </TabPanel>
                <TabPanel>
                   <OrderTab items={fruit}></OrderTab>
                </TabPanel>
                <TabPanel>
                    <OrderTab items={fish}></OrderTab>
                </TabPanel>
                <TabPanel>
                    <OrderTab items={meat}></OrderTab>
                </TabPanel>
                <TabPanel>
                    <OrderTab items={spice}></OrderTab>
                </TabPanel>
            </Tabs>
           </div>
        </div>
    );
};

export default Order;