import Image from 'next/image';

export function Logo() {
  return (
    <Image
      src="/Chess Rook and Knight Silhouettes.png"
      alt="ChessMastery Logo"
      width={40}
      height={40}
      className="h-10 w-auto"
    />
  );
}

export function WhiteLogo() {
  return (
    <Image
      src="/chesslogoinverrted.png"
      alt="ChessMastery Logo"
      width={40}
      height={40}
      className="h-8 w-auto sm:h-10"
    />
  );
}
