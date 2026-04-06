import Container from "../common/Container";

const TopBar = () => {
  return (
    <div className="bg-blue-600 text-white">
      <Container>
        <div className="text-center py-3 text-base font-medium">
          🎉 Get 20% OFF on all orders above ₹499 | Use code: PUREVEG20
        </div>
      </Container>
    </div>
  );
};

export default TopBar;
