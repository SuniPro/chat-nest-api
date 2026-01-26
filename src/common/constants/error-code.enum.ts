export class ErrorCode {
  static readonly EMPTY_FILE_EXCEPTION = new ErrorCode(
    400,
    "EMPTY_FILE_EXCEPTION",
    "전송하려는 파일이 없습니다.",
  );
  static readonly IO_EXCEPTION_ON_IMAGE_UPLOAD = new ErrorCode(
    500,
    "IO_EXCEPTION_ON_IMAGE_UPLOAD",
    "파일 업로드에 실패했습니다.",
  );
  static readonly NO_FILE_EXCEPTION = new ErrorCode(
    400,
    "NO_FILE_EXCEPTION",
    "파일이 없습니다.",
  );
  static readonly INVALID_FILE_EXCEPTION = new ErrorCode(
    400,
    "INVALID_FILE_EXCEPTION",
    "정상적인 파일이 아닙니다.",
  );
  static readonly PUT_OBJECT_EXCEPTION = new ErrorCode(
    500,
    "PUT_OBJECT_EXCEPTION",
    "객체 입력에 실패하였습니다.",
  );
  static readonly NON_LOGIN = new ErrorCode(
    401,
    "NON_TOKEN",
    "토큰이 없습니다.",
  );
  static readonly EXPIRED_TOKEN = new ErrorCode(
    401,
    "EXPIRED_TOKEN",
    "이미 만료된 토큰입니다.",
  );
  static readonly INVALID_TOKEN = new ErrorCode(
    401,
    "INVALID_TOKEN",
    "토큰의 시그니처가 일치하지 않습니다.",
  );
  static readonly IO_EXCEPTION_ON_IMAGE_DELETE = new ErrorCode(
    500,
    "IO_EXCEPTION_ON_IMAGE_DELETE",
    "삭제를 실패했습니다.",
  );
  static readonly CANNOT_BOARD_CREATE = new ErrorCode(
    400,
    "CANNOT_BOARD_CREATE",
    "제목 혹은 작성자가 없습니다.",
  );
  static readonly CANNOT_FOUND_USER = new ErrorCode(
    404,
    "CANNOT_FOUND_USER",
    "유저를 찾을 수 없습니다.",
  );
  static readonly CANNOT_SERVER_BOOT = new ErrorCode(
    500,
    "CANNOT_SERVER_BOOT",
    "서버를 실행할 수 없습니다",
  );
  static readonly CANNOT_CONNECT_SUPABASE = new ErrorCode(
    500,
    "CANNOT_CONNECT_SUPABASE",
    "SUPABASE와 연결할 수 없습니다.",
  );
  static readonly CANNOT_GET_MESSAGE = new ErrorCode(
    500,
    "CANNOT_GET_MESSAGE",
    "메세지를 가져올 수 없습니다.",
  );
  static readonly CANNOT_CREATE_CHAT_ROOM = new ErrorCode(
    500,
    "CANNOT_CREATE_CHAT_ROOM",
    "채팅방을 만드는데 실패했습니다.",
  );
  static readonly CANNOT_CREATE_WORKSPACE = new ErrorCode(
    500,
    "CANNOT_CREATE_WORKSPACE",
    "워크스페이스 생성에 실패했습니다.",
  );
  static readonly CANNOT_CREATE_WORKSPACE_MEMBER = new ErrorCode(
    500,
    "CANNOT_CREATE_WORKSPACE_MEMBER",
    "워크스페이스 멤버 생성에 실패했습니다.",
  );

  constructor(
    public readonly status: number,
    public readonly code: string,
    public readonly description: string,
  ) {}
}
