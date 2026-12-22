import { NewIn } from '../components/new-in';
import { RoomWalk } from '../components/room-walk';
import { ShopByType } from '../components/shop-by-type';

export default function HomePage() {
  return (
    <main>
      <RoomWalk />
      <NewIn />
      <ShopByType />
    </main>
  );
}
