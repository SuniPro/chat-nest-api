import { Injectable, Logger } from "@nestjs/common";
import { SupabaseService } from "../libs/db/supabase.service";
import { Workspace, WorkspaceMember } from "./types/workspace.types";
import { CannotCreateWorkspaceException } from "../common/exceptions/cannot-create-workspace.exception";
import { CreateWorkspaceDto } from "./dto/create-workspace.dto";
import { v4 as uuidv4 } from "uuid";
import { CreateWorkspaceMemberDto } from "./dto/create-member.dto";
import { PostgrestError } from "@supabase/supabase-js";
import { CannotCreateWorkspaceMemberException } from "../common/exceptions/cannot-create-workspace-member.exception";

@Injectable()
export class WorkspaceService {
  private readonly logger = new Logger(WorkspaceService.name);

  constructor(private readonly supabaseService: SupabaseService) {}

  async createWorkspace(dto: CreateWorkspaceDto): Promise<Workspace> {
    const id = uuidv4();
    const createdAt = new Date();

    try {
      const { error } = await this.supabaseService
        .getClient()
        .from("workspace")
        .insert({
          id,
          name: dto.name,
          created_at: createdAt,
        });

      if (error) {
        this.logger.error(error, "createWorkspace");
        throw new CannotCreateWorkspaceException();
      }

      return {
        id,
        name: dto.name,
        createdAt,
      };
    } catch (e) {
      this.logger.error(e, e.stack, "createWorkspace");
      throw new CannotCreateWorkspaceException();
    }
  }

  async getWorkspaces(userId: string): Promise<Workspace[]> {
    try {
      const { data, error } = await this.supabaseService
        .getClient()
        .from("workspace_member")
        .select("workspace(*)")
        .eq("user_id", userId);

      if (error) {
        this.logger.error(error, "getWorkspaces");
        throw new Error("Failed to get workspaces");
      }

      return data?.map((row) => row.workspace as unknown as Workspace) || [];
    } catch (e) {
      this.logger.error(e, "getWorkspaces");
      throw e;
    }
  }

  async getWorkspaceById(id: string): Promise<Workspace> {
    try {
      const { data, error } = await this.supabaseService
        .getClient()
        .from("workspace")
        .select("*")
        .eq("id", id)
        .single();

      if (error) {
        this.logger.error(error, "getWorkspaceById");
        throw new Error("Failed to get workspace");
      }

      return data as Workspace;
    } catch (e) {
      this.logger.error(e, "getWorkspaceById");
      throw e;
    }
  }

  async createWorkspaceMember(
    dto: CreateWorkspaceMemberDto,
  ): Promise<WorkspaceMember> {
    try {
      const id = uuidv4();

      const {
        error,
      }: {
        error: PostgrestError | null;
      } = await this.supabaseService
        .getClient()
        .from("workspace_member")
        .insert({
          id,
          workspace_id: dto.workspace_id,
          username: dto.username,
          role: dto.role,
        });

      if (error) {
        this.logger.error(error, "createWorkspaceMember");
        throw new CannotCreateWorkspaceMemberException();
      }

      return {
        id,
        workspaceId: dto.workspace_id,
        username: dto.username,
        role: dto.role,
      };
    } catch (e) {
      this.logger.error(e, "createWorkspaceMember");
      throw new CannotCreateWorkspaceMemberException();
    }
  }
}
